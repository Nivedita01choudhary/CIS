import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Logging middleware
app.use(morgan('combined'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    service: 'Crisis Intervention Backend API'
  });
});

// API routes
app.get('/api/auth/health', (req, res) => {
  res.json({ status: 'Auth service running' });
});

app.get('/api/conversations/health', (req, res) => {
  res.json({ status: 'Conversation service running' });
});

app.get('/api/crisis/health', (req, res) => {
  res.json({ status: 'Crisis service running' });
});

app.get('/api/users/health', (req, res) => {
  res.json({ status: 'User service running' });
});

app.get('/api/resources/health', (req, res) => {
  res.json({ status: 'Resource service running' });
});

app.get('/api/emergency/health', (req, res) => {
  res.json({ status: 'Emergency service running' });
});

// Socket.IO setup
io.on('connection', (socket) => {
  console.log(`New socket connection: ${socket.id}`);

  socket.on('join-conversation', (data) => {
    console.log(`User joined conversation: ${data.conversationId}`);
    socket.join(data.conversationId);
  });

  socket.on('send-message', (data) => {
    console.log(`Message received: ${data.content}`);
    
    // Simple crisis assessment logic
    const message = data.content.toLowerCase();
    let response = '';
    
    // Basic crisis detection
    if (message.includes('suicide') || message.includes('kill myself') || message.includes('want to die')) {
      response = 'I\'m very concerned about what you\'re saying. Your life has value and there are people who care about you. Please call the National Suicide Prevention Lifeline at 988 immediately, or text HOME to 741741 to reach the Crisis Text Line. You\'re not alone, and help is available 24/7.';
    } else if (message.includes('depressed') || message.includes('sad') || message.includes('hopeless')) {
      response = 'I hear that you\'re feeling down, and I want you to know that it\'s okay to feel this way. Depression is treatable, and you don\'t have to go through this alone. Would you like to talk more about what\'s been going on? There are also professional resources available to help.';
    } else if (message.includes('anxiety') || message.includes('panic') || message.includes('worried')) {
      response = 'Anxiety can be really overwhelming. It sounds like you\'re going through a difficult time. Remember to breathe - try taking slow, deep breaths. You\'re safe right now. Would you like to talk about what\'s causing your anxiety?';
    } else if (message.includes('abuse') || message.includes('hurt me') || message.includes('afraid')) {
      response = 'I\'m so sorry you\'re experiencing this. You deserve to be safe and treated with respect. If you\'re in immediate danger, please call 911. You can also call the National Domestic Violence Hotline at 800-799-7233 for confidential support. You\'re not alone.';
    } else {
      response = `Thank you for sharing that with me. I'm here to listen and support you. How are you feeling right now? Remember, if you're in crisis, help is available 24/7.`;
    }
    
    const responseMessage = {
      id: `msg_${Date.now()}`,
      content: response,
      senderType: 'BOT',
      messageType: 'TEXT',
      timestamp: new Date()
    };
    
    io.to(data.conversationId).emit('new-message', responseMessage);
  });

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: {
      message: 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    },
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.originalUrl} not found`
    },
    timestamp: new Date().toISOString()
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Crisis Intervention Backend API running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${PORT}/api`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/health`);
  console.log(`🔗 Socket.IO: ws://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
}); 