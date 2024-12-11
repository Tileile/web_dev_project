## My part

In the project, I worked on the back-end. Specifically the user related functionality and the messaging functionality. I wrote the user model and controller functions and the messaging model and functions used in the chat functionality. I worked with Toni on implementing Socket.io on the server, as he wrote the messaging component in the front-end and understood how the chat should be implemented very well. I also wrote tests for the user functions and documented the user routes with Swagger. 

## Code snippets

## 1: User model

user.js handles user information saving and fetching from the database.

```js
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const ItemService = require('../services/ItemService.js');

/*
// id is added when user is added to the database with the header "_id"

 userModel = {
    "username": "username",
    "password": "password", // hashed when added to the database
    "email": "email",
    "phone": "phone",
    "city": "city",
    "region": "region",
    "fullName": "fullName"
} */

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    hashedPassword: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    region: { type: String, required: true },
    fullName: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);

// Hashing password
async function hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
}

// Comparing password
async function comparePassword(inputPw, hashPw) {
    return await bcrypt.compare(inputPw, hashPw);
}

// Adding user to the database
async function addUser(username, hashedPassword, email, phone, city, region, fullName) {
    const user = new User({
        username: username,
        hashedPassword: hashedPassword,
        email: email,
        phone: phone,
        city: city,
        region: region,
        fullName: fullName
    });

    try {
        await user.save();
        return { success: true, message: 'User added successfully' };
    } catch (error) {
        if (error.code === 11000) {
            return { success: false, message: 'Username already exists' };
        }
        console.error('Error adding user', error);
        return { success: false, message: 'Error adding user' };
    }

}

// get user id by username
async function getUserID(username) {
    const user = await User
        .findOne({ username: username })
        .exec();
    return user._id;
}

// fetch user info by username
async function fetchUserInfo(username) {
    const user = await User
        .findOne({ username: username })
        .select('-hashedPassword')
        .exec();
    return user;
}


// delete user by username
async function deleteUser(username) {
    const userId = await getUserID(username);
    try {
        await User.deleteOne
            ({ username: username })
            .exec();
        await ItemService.deleteItemsByUser(userId);
            return { success: true, message: 'User deleted successfully' };
    } catch (error) {
        console.error('Error deleting user', error);
    }
}

// update user by username
async function updateUser(username, email, phone, city, region, fullName) {
    try {
        await User.updateOne
            ({ username: username }, { email: email, phone: phone, city: city, region: region, fullName: fullName })
            .exec();
        return { success: true, message: 'User updated successfully' };
    } catch (error) {
        console.error('Error updating user', error);
    }
}

module.exports = { addUser, hashPassword, comparePassword, getUserID, fetchUserInfo, deleteUser, updateUser, User };
```

In retrospect, the updateUser function should have been implemented with the PUT-request in mind, as it now requires all parameters of the user in order for the changes to be effective.

# LLM assesment:
The code snippet is generally well-written with good use of asynchronous operations and error handling. Some functions could be improved by handling cases where the user is not found and returning appropriate messages.

## 2: User contoller

The user controller handles incoming requests form the front-end, and calls functions from the user model accordingly. Additionally, the loginUser function handles user authentication by providing the browser with cookies with the accessTokens and refreshTokens. Originally, I had written the JWT-logic with sessionStorage in mind, but we decided to use cookies, after which I received help from Toni and Sasu in implementing the cookie sending. The refreshToken is saved to the database, so when the accessToken expires, the app checks the database for non-expired refreshTokens. This removes the need to create new tokens everytime the user logs in.

```js
require('dotenv').config();
const ItemService = require('../services/ItemService.js');
const { hashPassword, addUser, User, comparePassword, getUserID, deleteUser, updateUser, fetchUserInfo } = require('../model/user');

const Token = require('../model/tokenModel');
const jwt = require('jsonwebtoken');


const registerUser = async (req, res) => {
    const { username, password, email, phone, city, region, fullName } = req.body;
    try {
        const hashedPassword = await hashPassword(password);
        const result = await addUser(username, hashedPassword, email, phone, city, region, fullName);
        if (result.success) {
            res.status(201).json({ message: result.message });
        } else {
            res.status(400).json({ message: result.message });
        }
    } catch (error) {
        res.status(500).send('error: ' + error);
    }

};

const loginUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username: username });

        // Checking if user exists
        if (!user) {
            res.status(400).json({ error: "User not found" });
            return;
        }

        // Password checking
        const passwordMatch = await comparePassword(password, user.hashedPassword);
        if (passwordMatch) {
            // JWT token creation
            const payload = { username: user.username, email: user.email, user_id: user._id };
            const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15s' });
            const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });

            let tokenDoc = await Token.findOne({ userId: user._id });

            if (tokenDoc) {
                tokenDoc.token = refreshToken;
                await tokenDoc.save();
            } else {
                tokenDoc = await Token.create({ token: refreshToken, userId: user._id });
            }

            user.refreshToken = tokenDoc._id;
            await user.save();

            res.cookie('accessToken', accessToken, {
                httpOnly: true,      // Cannot be accessed by JavaScript
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'Strict',  // CSRF protection, use 'Lax' if needed
                maxAge: 15000, // 1 hour expiration
            });

            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,      // Cannot be accessed by JavaScript
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'Strict',  // CSRF protection, use 'Lax' if needed
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days expiration
            });

            const resUser = await fetchUserInfo(user.username);

            return res.status(200).send(resUser);
        } else {
            res.status(403).send({ error: 'password or username incorrect' });
        }
    } catch (error) {
        res.status(500).send({ error: 'error: ' + error });
    }
}

// get userID by username
const getUserByName = async (req, res) => {
    const { username } = req.body;
    const id = await getUserID(username);
    if (!id) {
        red.status(400).send('user not found');
    } else {
        res.status(200).send(id);
    }
}

// get user info by username, used in front-end to display seller information
const getUserInfo = async (req, res) => {
    const { username } = req.body;
    try {
        const user = await fetchUserInfo(username);
        if (!user) {
            res.status(400).send({ error: 'user not found' });
        } else {
            res.status(200).send(user);
        }
    } catch (error) {
        res.status(500).send('error: ' + error);
    }
}

// delete user information, including associated items
const userDelete = async (req, res) => {
    await ItemService.deleteItemsByUserId(req.user);
    const { username } = req.user;
    const userId = await getUserID(username);
    console.log('userId: ' + userId);
    if (!userId) {
        return res.status(400).json('User not found');
    }
    const result = await deleteUser(userId);
    if (result.success) {
        res.status(200).json(result.message);
    } else {
        res.status(400).json(result.message);
    }
}

// update user information
const userUpdate = async (req, res) => {
    const { username } = req.user.username;
    const { email, phone, city, region, fullName } = req.body;
    const result = await updateUser(username, email, phone, city, region, fullName);
    if (result.success) {
        res.status(200).json(result.message);
    } else {
        res.status(400).json(result.message);
    }
}

// get logged in user information
const getCurrentUser = async (req, res) => {
    const { username } = req.user;
    const user = await fetchUserInfo(username);
    if (!user) {
        res.status(400).send({ error: 'user not found' });
    } else {
        res.status(200).send(user);
    }
}

// log user out, clear cookies
const logoutUser = async (req, res) => {
    res.clearCookie('refreshToken');
    res.clearCookie('accessToken');

    res.status(204).send();
};

module.exports = { registerUser, loginUser, getUserByName, userDelete, userUpdate, getUserInfo, getCurrentUser, logoutUser };
```

# LLM assesment:
The code snippet is generally well-written with good use of asynchronous operations and error handling. Some functions could be improved by handling cases where the user is not found more gracefully. The use of JWT tokens and cookies for authentication is well-implemented.

## 3: messageModel

The messageModel is utilized in the chat functionality. Originally written to be used in an email-style messaging feature, I reutilized this model to be used in the Socket.io chat. Here, every chat message is saved to the database in a separate messages collection, and then that message's ID is saved to the corresponding chatroom document in the chatrooms collection. This way the front-end is able to render previous messages when a user reconnects to a chatroom. The model also includes functionality to flag messages read or unread, from which the front-end renders the count of unread messages to the navbar. Also included is the ability for the server to emit system messages in the event that the title of the chatroom (the subject of the conversation) changes.

```js
const mongoose = require('mongoose');
const { User } = require('./user');

const messageSchema = new mongoose.Schema({
    sender: { type: String, ref: 'User' },
    receiver: { type: String, ref: 'User' },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    time_created: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

const chatroomSchema = new mongoose.Schema({
    title: { type: String, required: true },
    participants: [{ type: String, ref: 'User' }],
    related_item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
    messages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Message' }]
});

const Chatroom = mongoose.model('Chatroom', chatroomSchema);

// find chatroom

async function findChatroom(participants) {
    let chatroom = await Chatroom.findOne({ participants: { $all: participants } }).exec();

    if (!chatroom) {
        console.log('Chatroom not found');
        return null;
    }

    return chatroom;
}

// create chatroom, used in the frontend to create chatrooms between users if a room between the users does not already exist

async function createChatroom(title, participants, related_item) {
    let chatroomCheck = await findChatroom(participants);

    if (chatroomCheck && chatroomCheck.success !== false) {
        let updatedChatroom = await editChatroom(chatroomCheck, title, related_item);
        return updatedChatroom;
    } else {
        console.log('creatring chatroom');
        let chatroom = new Chatroom({ title: title, participants: participants, related_item: related_item });
        try {
            await chatroom.save();
            return chatroom;
        } catch (error) {
            return { success: false, message: 'Error creating chatroom' };
        }
    }
}

// edit the chatroom title and related item, used in the frontend to change chatroom subjects

async function editChatroom(chatroom, title, related_item) {
    let newTitle = title;
    try {
        chatroom.title = newTitle;
        chatroom.related_item = related_item;
        chatroom.save();
        return chatroom;
    } catch (error) {
        return { success: false, message: error };
    }
}

// flag all chatroom messages read, used in front-end to mark all messages as read when entering a chatroom

async function flagChatroomRead(chatroomId, username) {
    let chatroom = await Chatroom.findOne({ _id: chatroomId });
    if (!chatroom) {
        console.log('Chatroom not found');
        return { success: false, message: 'Chatroom not found' };
    } else {
        await Message.updateMany(
            {
                _id: { $in: chatroom.messages },
                read: false,
                sender: { $ne: username }
            },
            {
                $set: { read: true }
            }
        );
        return { success: true, message: 'Chatroom read' };
    }
}

// flag message as read, updates the message in the database to be read

async function flagMessageRead(messageId, username) {
    let message = await Message.findById(messageId);
    if (!message) {
        return { success: false, message: 'Message not found' };
    } else {
        try {
            if(message.sender !== username) {
            message.read = true;
            message.save();
            return { success: true, message: 'Message read' };
            }
        } catch (error) {
            return { success: false, message: error };
        }
    }
}

// send system message to a chatroom, used to let users know of changed conversation subjects

async function sendSystemMessage(participants, related_item, message) {
    try {
        const receiver = await User.findOne({ username: participants[1] });
        const sender = await User.findOne({ username: participants[0] });
        if (!sender) {
            console.error('Sender not found');
            return { success: false, message: 'Sender not found' };
        }
        if (!receiver) {
            console.error('Receiver not found');
            return { success: false, message: 'Receiver not found' };
        }
        const chatroom = await findChatroom(participants);
        if (!chatroom) {
            console.error('Chatroom not found');
            return { success: false, message: 'Chatroom not found' };
        }

        const messageContent = new Message({
            message,
            sender: 'system',
        });

        if (!chatroom.messages) {
            chatroom.messages = [];
        }

        chatroom.messages.push(messageContent._id);
        await chatroom.save();
        await messageContent.save();

        console.log('System message sent: ' + message);

        return { success: true, message: 'System message sent' };
    } catch (error) {
        console.error('Error sending system message:', error);
        return { success: false, message: error };
    }
}

// send message to a chatroom used to save messages to the database

async function sendMessage(sender, receiver, related_item, message) {
    const senderUser = await User.findOne({ username: sender });
    const receiverUser = await User.findOne({ username: receiver });

    if (!senderUser || !receiverUser) {
        return { success: false, message: 'Sender or receiver not found' };
    }

    const participants = [senderUser.username, receiverUser.username];
    const chatroom = await findChatroom(participants, related_item);

    if (!chatroom) {
        return { success: false, message: 'Chatroom not found' };
    }

    const messageContent = new Message({
        message,
        sender: senderUser.username,
        sender_id: senderUser._id,
    });

    if (!chatroom.messages) {
        chatroom.messages = [];
    }

    chatroom.messages.push(messageContent._id);
    await chatroom.save();
    await messageContent.save();

    console.log('Message sent: ' + message);

    return { success: true, message: 'Message sent' };
}

// fetch chatrooms for a user, used in the frontend to display chatrooms

async function fetchChatrooms(username) {
    const user = await User.findOne({ username: username });

    if (!user) {
        return { success: false, message: 'User not found' };
    }

    const chatrooms = await Chatroom.find({ participants: user.username }, { messages: 0 }).exec();

    return {
        success: true,
        chatrooms: chatrooms
    };
}

// fetch messages for a chatroom, used in the frontend to display chatroom messages

async function fetchChatroomMessages(chatroomId) {
    const chatroom = await Chatroom.findOne({ _id: chatroomId });

    if (!chatroom) {
        return { success: false, message: 'Chatroom not found' };
    }
    try {
        const messages = await Message.find({ _id: { $in: chatroom.messages } }).exec();
        return { success: true, messages: messages };
    } catch (error) {
        return { success: false, message: error };
    }

}

// fetch unread messages count for a user, used in the frontend to display unread message count

async function fetchUnreadCount(username) {
    let unreadCount = 0;
    const user = await User.findOne({ username: username });

    if (!user) {
        return { success: false, message: 'User not found' };
    }

    const chatrooms = await Chatroom.find({ participants: user.username }).exec();
    for (const chatroom of chatrooms) {
        const unreadMessages = await Message.find({
            _id: { $in: chatroom.messages },
            read: false,
            sender: { $ne: user.username }
        }).exec();
        unreadCount += unreadMessages.length;
    }

    return { success: true, unreadCount: unreadCount };
}


module.exports = { sendSystemMessage, sendMessage, findChatroom, createChatroom, fetchChatrooms, fetchChatroomMessages, flagMessageRead, flagChatroomRead, fetchUnreadCount, Message, Chatroom };
```

# LLM assesment:

The code snippet is generally well-written with good use of asynchronous operations and error handling. The use of Mongoose schemas and references ensures proper data modeling and relationships. Some functions could benefit from additional error handling and validation, but overall, the code is robust and well-structured.

## 6: messageController

The messageController is responsible for handling requests to the message model. It contains functions for handling message sending in the event that a chatroom already exists between the participants, prompting the server to change the chatroom title and emitting a system message.

```js
const { fetchChatroomMessages, fetchChatrooms, sendMessage, findChatroom, createChatroom, fetchUnreadCount } = require('../model/messageModel');

// fetch chatrooms for a user, used in the frontend to display chatrooms
const fetchChatroomsByUser = async (req, res) => {
    const username = req.body.username;
    const messages = await fetchChatrooms(username);
    if (!messages) {
        res.status(400).send('no messages found');
    } else {
        res.status(200).send(messages);
    }
}

// fetch messages for a chatroom, used in the frontend to display chatroom messages
const fetchChatroomMsgs = async (req, res) => {
    const { chatroomId } = req.body;

    try {
        const result = await fetchChatroomMessages(chatroomId);
        if (result.success) {
            res.status(200).send(result.messages);
        } else {
            res.status(400).send(result.message);
        }
    } catch (error) {
        res.status(500).send('error' + error);
    }
}

// send message to a user, saves message to database
const sendMessageToUser = async (req, res) => {
    const { username: sender } = req.user;
    const { receiver, related_item, message } = req.body;
    try {
        const result = await sendMessage(sender, receiver, related_item, message);
        if (result.success) {
            res.status(201).send(result.message);
        } else {
            res.status(400).send(result.message);
        }
    } catch (error) {
        res.status(500).send('error: ' + error);
        console.log(error, " in userController")
    }
}

// start chat with a user, creates a chatroom if chatroom between participants doesn't already exist
const startChat = async (req, res) => {
    try {
        const { sender, title, related_item, receiver, message } = req.body.chatMessage;

        let chatroom = await createChatroom(title, [sender, receiver], related_item);

        if (!chatroom) {
            return res.status(400).send('Error creating chatroom');
        }

        res.status(201).send({ roomId: chatroom._id });
    } catch (error) {
        console.error('Error in startChat:', error);
        res.status(500).send('Internal server error');
    }
};

// fetch unread messages count for a user
const fetchUnreadMessages = async (req, res) => {
    const { username } = req.user;
    try {
        const result = await fetchUnreadCount(username);
        if (result.success) {
            res.status(200).send({ unreadCount: result.unreadCount });
        } else {
            res.status(400).send({ message: result.message || 'Error fetching unread messages' });
        }
    } catch (error) {
        console.error('Error in fetchUnreadMessages:', error);
        res.sendStatus(500);
    }
};


module.exports = { fetchChatroomMsgs, fetchChatroomsByUser, sendMessageToUser, startChat, fetchUnreadMessages };

```
# LLM assesment:

The code snippet is generally well-written with good use of asynchronous operations and error handling. The use of try-catch blocks ensures that errors are caught and appropriate responses are sent. Some functions could benefit from additional error handling and validation, but overall, the code is robust and well-structured.

## 7: index.js with socket.io logic

index.js includes the Socket.io logic which handles real-time messaging. I originally wrote the logic for basic chat message emitting, but as Toni's messages component evolved, he stepped in to help with the back-end implementation of Socket.io. We worked together to implement different features, and Toni was a major part in fixing bugs when integrating with the front-end.

```js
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
```

# LLM assesment:

The code snippet is well-written with good use of asynchronous operations and error handling. The Socket.IO setup and event handling are robust and ensure that the server can handle various types of interactions. The use of CORS configuration and proper logging enhances the security and maintainability of the code.