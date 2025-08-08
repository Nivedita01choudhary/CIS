'use client';

import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';

export default function CrisisInterventionChat() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Array<{
    id: string;
    content: string;
    senderType: 'USER' | 'BOT' | 'SUPERVISOR';
    timestamp: Date;
  }>>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [conversationId] = useState('demo-conversation-123');

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:3001');
    
    newSocket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
      
      // Join conversation
      newSocket.emit('join-conversation', {
        userId: 'demo-user',
        conversationId: conversationId
      });
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    newSocket.on('new-message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    setSocket(newSocket);

    // Add welcome message
    setMessages([{
      id: 'welcome',
      content: 'Hello! I\'m here to help you. This is a crisis intervention support system. How are you feeling today?',
      senderType: 'BOT',
      timestamp: new Date()
    }]);

    return () => {
      newSocket.close();
    };
  }, [conversationId]);

  const sendMessage = () => {
    if (!inputMessage.trim() || !socket) return;

    const message = {
      conversationId,
      content: inputMessage,
      messageType: 'TEXT' as const
    };

    socket.emit('send-message', message);
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">🚨 Crisis Intervention Support</h1>
              <p className="text-red-100">24/7 AI-powered crisis intervention and support</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
              <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.senderType === 'USER' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.senderType === 'USER'
                    ? 'bg-blue-600 text-white'
                    : message.senderType === 'BOT'
                    ? 'bg-gray-100 text-gray-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={!isConnected}
            />
            <button
              onClick={sendMessage}
              disabled={!isConnected || !inputMessage.trim()}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </div>
          
          {/* Emergency Resources */}
          <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-200">
            <h3 className="font-semibold text-red-800 mb-2">🚨 Emergency Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-red-600">📞</span>
                <span>National Suicide Prevention: <strong>988</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-600">💬</span>
                <span>Crisis Text Line: <strong>741741</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-600">🚨</span>
                <span>Emergency Services: <strong>911</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-600">🏠</span>
                <span>Domestic Violence: <strong>800-799-7233</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 