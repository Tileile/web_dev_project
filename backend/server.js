const connectDB = require("./config/db");
const express = require('express');
const cors = require('cors');
const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./swaggerConfig');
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
//const { Server } = require("socket.io");
const config = require('./utils/config')
const app = express();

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
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));
/*
const port = process.env.PORT || 4000;
// Start the server
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});*/



module.exports = app;
