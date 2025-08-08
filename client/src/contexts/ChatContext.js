import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [riskLevel, setRiskLevel] = useState('LOW');
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const socketRef = useRef(null);

  // Initialize socket connection
  useEffect(() => {
    if (isAuthenticated && user) {
      socketRef.current = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:5000');
      
      socketRef.current.on('connect', () => {
        console.log('Connected to chat server');
        socketRef.current.emit('join-chat', user.id);
      });

      socketRef.current.on('disconnect', () => {
        console.log('Disconnected from chat server');
      });

      return () => {
        if (socketRef.current) {
          socketRef.current.disconnect();
        }
      };
    }
  }, [isAuthenticated, user]);

  // Load chat history
  useEffect(() => {
    if (isAuthenticated && user) {
      loadChatHistory();
    }
  }, [isAuthenticated, user]);

  const loadChatHistory = async () => {
    try {
      const response = await axios.get('/api/chat/history');
      setChatHistory(response.data.messages || []);
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const sendMessage = async (message) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
      userId: user?.id
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Send to crisis assessment endpoint
      const crisisResponse = await axios.post('/api/crisis/assess', {
        message,
        userId: user?.id
      });

      const { response: aiResponse, riskLevel: newRiskLevel } = crisisResponse.data;

      const botMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date().toISOString(),
        riskLevel: newRiskLevel
      };

      setMessages(prev => [...prev, botMessage]);
      setRiskLevel(newRiskLevel);

      // Show emergency alert for critical risk
      if (newRiskLevel === 'CRITICAL') {
        setShowEmergencyAlert(true);
        toast.error('⚠️ Critical risk detected. Please seek immediate help.', {
          duration: 10000,
          icon: '🚨'
        });
      }

      // Save message to history
      await axios.post('/api/chat/save', {
        message: userMessage.text,
        response: botMessage.text,
        riskLevel: newRiskLevel,
        userId: user?.id
      });

    } catch (error) {
      console.error('Failed to send message:', error);
      toast.error('Failed to send message. Please try again.');
      
      const errorMessage = {
        id: Date.now() + 1,
        text: 'I apologize, but I\'m having trouble responding right now. Please try again or contact emergency services if you need immediate help.',
        sender: 'bot',
        timestamp: new Date().toISOString(),
        isError: true
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setRiskLevel('LOW');
    setShowEmergencyAlert(false);
  };

  const getEmergencyResources = async () => {
    try {
      const response = await axios.get('/api/crisis/resources');
      return response.data;
    } catch (error) {
      console.error('Failed to get emergency resources:', error);
      return null;
    }
  };

  const createSafetyPlan = async (planData) => {
    try {
      const response = await axios.post('/api/crisis/safety-plan', {
        ...planData,
        userId: user?.id
      });
      toast.success('Safety plan created successfully');
      return response.data;
    } catch (error) {
      console.error('Failed to create safety plan:', error);
      toast.error('Failed to create safety plan');
      return null;
    }
  };

  const value = {
    messages,
    isTyping,
    riskLevel,
    showEmergencyAlert,
    setShowEmergencyAlert,
    chatHistory,
    sendMessage,
    clearChat,
    getEmergencyResources,
    createSafetyPlan
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}; 