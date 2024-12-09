const connectDB = require("./config/db");
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { sendSystemMessage, sendMessage, flagChatroomRead, fetchUnreadCount } = require('./model/messageModel');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/userRoutes');
const messageRouter = require('./routes/messageRouter');
const itemRouter = require('./routes/itemRouter')
const searchRouter = require('./routes/searchRouter')
const categoryRouter = require('./routes/categoryRouter')
const profileRoutes = require('./routes/profileRoutes')
const locationRoutes = require('./routes/locationRoutes')
const path = require('path')
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});
const morgan = require('morgan');

app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use(morgan('tiny'))

//connects to database
connectDB();


app.use('/user', userRoutes);
app.use('/api/messages', messageRouter);
app.use('/api/item', itemRouter)
app.use('/api/search', searchRouter)
app.use('/api/profile', profileRoutes)
app.use('/api/categories', categoryRouter)
app.use('/api/locations', locationRoutes)

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Socket.IO logic
io.on('connection', (socket) => {
  console.log('New client connected');
  //register the user to the socket
  socket.on('register', (username) => {
    socket.username = username;
    socket.join(username);
  });

  socket.on('joinRoom', (data) => {
    //console.log('Room joined:', data);
    socket.join(data.roomId);
    flagChatroomRead(data.roomId, data.username);
    io.to(data.username).emit('updateNotifications', fetchUnreadCount(data.username));
  });
  socket.on('leaveRoom', (data) => {
    console.log('Room left:', data);
    socket.leave(data);
  });

  socket.on('chatMessage', async (data) => {

    // Save the message to the database
    try {
      const result = await sendMessage(data.sender, data.receiver, data.related_item, data.message);

      // Emit the message to the chatroom
      io.to(data.roomId).emit('receiveMessage', data);

      // Ensure receiver is in the room
      socket.join(data.roomId);

      // Check if the receiver is in the chatroom
      const clients = await io.in(data.roomId).fetchSockets();
      const receiverInRoom = clients.some(clientSocket => clientSocket.username === data.receiver);
      if (receiverInRoom) {
        await flagChatroomRead(data.roomId, data.receiver);
        const unreadCount = await fetchUnreadCount(data.receiver);
        io.to(data.receiver).emit('updateNotifications', unreadCount);
      }
      else {
        // If the receiver is not in the chatroom, emit the message to the user-specific room
        const unreadCount = await fetchUnreadCount(data.receiver);
        io.to(data.receiver).emit('updateNotifications', unreadCount);
      }
    } catch (error) {
      console.error('Error saving message:', error);
    }
  });

  socket.on('chatroomTitleChange', async (data) => {
    console.log('Chatroom title change:', data);
    io.emit('updateChatroomTitle', data.title);
  
    // Emit a chat message to the room with the new title
    const chatMessage = {
      message: `The chatroom title has been changed to: ${data.title}`,
      timestamp: new Date(),
      related_item: data.related_item
    };

    // save the system message to the database
    const result = await sendSystemMessage([data.sender, data.receiver], data.related_item, chatMessage.message);
    if (!result.success) {
      console.error('Error sending system message');
    }
    io.to(data.roomId).emit('receiveUpdateMessage', chatMessage);
  });
    

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

//frontend
//app.use('/api/token/auth', authenticate)
//app.use('/api/token/auth/refresh', checkRefreshToken)
const port = process.env.PORT || 4000;
// Start the server
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});