const connectDB = require("./config/db");
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { sendMessage, flagChatroomRead, fetchUnreadCount } = require('./model/messageModel');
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

app.use(express.json());
app.use(cors());
app.use(cookieParser());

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

  socket.on('joinRoom', (data) => {
      console.log('Room joined:', data);
      socket.join(data.roomId); 
      flagChatroomRead(data.roomId, data.username);
      io.emit('updateNotifications', fetchUnreadCount(data.username));
  });

  socket.on('chatMessage', (data) => {
      console.log('Message received:', data);

      // Save the message to the database
      sendMessage(data.sender, data.receiver, data.related_item, data.message)
          .then((result) => {
              console.log(result);
          } 
      );
      // Emit the message back to the client
      io.emit('receiveMessage', data);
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
