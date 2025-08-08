const express = require('express');
const router = express.Router();

// In-memory conversation storage (in production, use a database)
let conversations = [];

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// AI Chatbot Response Generator
const generateAIResponse = (userMessage, conversationHistory = []) => {
  const crisisKeywords = [
    'suicide', 'kill myself', 'end it all', 'want to die', 'no reason to live',
    'depressed', 'hopeless', 'worthless', 'anxiety', 'panic', 'emergency',
    'crisis', 'help', 'urgent', 'dangerous', 'harm', 'hurt'
  ];

  const isCrisis = crisisKeywords.some(keyword => 
    userMessage.toLowerCase().includes(keyword)
  );

  if (isCrisis) {
    return {
      message: `I'm here for you, and I want you to know that your life has value. You're not alone in this. 

If you're having thoughts of suicide or self-harm, please:
• Call the National Suicide Prevention Lifeline at 988 (available 24/7)
• Text HOME to 741741 to reach the Crisis Text Line
• Go to your nearest emergency room
• Call 911 if you're in immediate danger

Would you like to talk about what's bringing you to this point? I'm here to listen without judgment.`,
      isCrisis: true,
      urgency: 'high'
    };
  }

  // General supportive responses
  const supportiveResponses = [
    "I hear you, and I want you to know that your feelings are valid. Can you tell me more about what's going on?",
    "It sounds like you're going through a really difficult time. I'm here to listen and support you.",
    "Thank you for sharing that with me. You're showing real strength by reaching out. What would be most helpful for you right now?",
    "I can sense that you're struggling, and I want you to know that you don't have to face this alone. What's on your mind?",
    "Your feelings matter, and so do you. Let's talk about what's happening and how we can work through this together."
  ];

  const randomResponse = supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)];

  return {
    message: randomResponse,
    isCrisis: false,
    urgency: 'low'
  };
};

// Send a message to the chatbot
router.post('/send', authenticateToken, async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    const userId = req.user.userId;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    // Find or create conversation
    let conversation = conversations.find(c => c.id === conversationId && c.userId === userId);
    
    if (!conversation) {
      conversation = {
        id: Date.now().toString(),
        userId,
        messages: [],
        createdAt: new Date(),
        lastActivity: new Date()
      };
      conversations.push(conversation);
    }

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: message,
      sender: 'user',
      timestamp: new Date()
    };

    conversation.messages.push(userMessage);

    // Generate AI response
    const aiResponse = generateAIResponse(message, conversation.messages);
    
    const botMessage = {
      id: (Date.now() + 1).toString(),
      content: aiResponse.message,
      sender: 'bot',
      timestamp: new Date(),
      isCrisis: aiResponse.isCrisis,
      urgency: aiResponse.urgency
    };

    conversation.messages.push(botMessage);
    conversation.lastActivity = new Date();

    // Keep only last 50 messages to prevent memory issues
    if (conversation.messages.length > 50) {
      conversation.messages = conversation.messages.slice(-50);
    }

    res.json({
      conversationId: conversation.id,
      message: botMessage,
      isCrisis: aiResponse.isCrisis,
      urgency: aiResponse.urgency
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

// Get conversation history
router.get('/conversations', authenticateToken, (req, res) => {
  try {
    const userId = req.user.userId;
    const userConversations = conversations
      .filter(c => c.userId === userId)
      .map(c => ({
        id: c.id,
        createdAt: c.createdAt,
        lastActivity: c.lastActivity,
        messageCount: c.messages.length,
        lastMessage: c.messages[c.messages.length - 1]?.content || 'No messages'
      }))
      .sort((a, b) => new Date(b.lastActivity) - new Date(a.lastActivity));

    res.json({ conversations: userConversations });

  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Get specific conversation
router.get('/conversation/:conversationId', authenticateToken, (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user.userId;

    const conversation = conversations.find(c => 
      c.id === conversationId && c.userId === userId
    );

    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    res.json({ conversation });

  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: 'Failed to fetch conversation' });
  }
});

// Start new conversation
router.post('/conversation', authenticateToken, (req, res) => {
  try {
    const userId = req.user.userId;

    const newConversation = {
      id: Date.now().toString(),
      userId,
      messages: [],
      createdAt: new Date(),
      lastActivity: new Date()
    };

    conversations.push(newConversation);

    res.status(201).json({
      conversationId: newConversation.id,
      message: 'New conversation started'
    });

  } catch (error) {
    console.error('Create conversation error:', error);
    res.status(500).json({ error: 'Failed to create conversation' });
  }
});

// Delete conversation
router.delete('/conversation/:conversationId', authenticateToken, (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user.userId;

    const conversationIndex = conversations.findIndex(c => 
      c.id === conversationId && c.userId === userId
    );

    if (conversationIndex === -1) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    conversations.splice(conversationIndex, 1);

    res.json({ message: 'Conversation deleted successfully' });

  } catch (error) {
    console.error('Delete conversation error:', error);
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
});

module.exports = router; 