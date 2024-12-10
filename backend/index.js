const app = require('./server')
const http = require('http')
const config = require('./utils/config')
const logger = require('./utils/logger')
const { Server } = require("socket.io");
const { sendMessage, flagChatroomRead, fetchUnreadCount, sendSystemMessage } = require('./model/messageModel');

const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
    },
});


// Socket.IO logic
io.on('connection', (socket) => {
  console.log('New client connected');
  //register the user to the socket
  socket.on('register', (username) => {
    socket.username = username;
    socket.join(username);
  });

  socket.on('joinRoom', (data) => {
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
    message = {
      sender: data.sender,
      receiver: data.receiver,
      related_item: data.related_item,
      message: data.message,
      time_created: data.time_created,
    }
    try {
      const result = await sendMessage(data.sender, data.receiver, data.related_item, data.message);
      // Emit the message to the chatroom
      io.to(data.roomId).emit('receiveMessage', message);
      // Ensure receiver is in the room
      //socket.join(data.roomId);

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
    participants = [data.sender, data.receiver];
    io.to(data.roomId).emit('updateChatroomTitle', data.title, data.related_item);
    io.to(data.receiver).emit('roomChange');
    // Emit a chat message to the room with the new title
    const systemMessage = {
      sender: 'system',
      message: `The chatroom title has been changed to: ${data.title}`,
      time_created: data.time_created,
      related_item: data.related_item
    };

    // save the system message to the database
    const result = await sendSystemMessage(
      [data.sender, data.receiver],
      data.related_item,
      systemMessage.message
    );
    if (!result.success) {
      console.error('Error sending system message');
    }
    io.to(data.roomId).emit('receiveUpdateMessage', systemMessage);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

server.listen(config.PORT, () => {
    logger.info(`Server running on port ${config.PORT}`)
})

