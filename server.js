const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const PORT = 3001;

app.use(cors());
app.use(express.json());

// Serve home page at root URL
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/home.html');
});

app.use(express.static('public'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'Crisis Intervention API' });
});

// Socket.IO setup
io.on('connection', (socket) => {
  console.log(`New connection: ${socket.id}`);

  socket.on('join-conversation', (data) => {
    socket.join(data.conversationId);
  });

  socket.on('send-message', (data) => {
    console.log(`Message: ${data.content}`);
    
    // Simple crisis detection
    const message = data.content.toLowerCase();
    let response = '';
    
    if (message.includes('suicide') || message.includes('kill myself') || message.includes('want to die')) {
      response = 'I\'m very concerned about what you\'re saying. Please call 988 immediately. Your life has value.';
    } else if (message.includes('depressed') || message.includes('sad')) {
      response = 'I hear you\'re feeling down. Depression is treatable. Would you like to talk more?';
    } else if (message.includes('anxiety') || message.includes('panic')) {
      response = 'Anxiety can be overwhelming. Try taking slow breaths. You\'re safe right now.';
    } else {
      response = 'Thank you for sharing. I\'m here to listen and support you. How are you feeling?';
    }
    
    io.to(data.conversationId).emit('new-message', {
      id: Date.now(),
      content: response,
      senderType: 'BOT',
      timestamp: new Date()
    });
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Crisis Intervention Server running on port ${PORT}`);
}); 