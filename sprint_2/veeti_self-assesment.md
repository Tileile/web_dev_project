# Sprint 2 Self-Assesment, Veeti Kolanen

# User model

``` javascript
const fs = require('fs');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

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

const messageSchema = new mongoose.Schema({
    sender: { type: String, ref: 'User' },
    receiver: { type: String, ref: 'User' },
    message: { type: String, required: true }
});

const Message = mongoose.model('Message', messageSchema);

// Hashing password
async function hashPassword(password) {
    console.log('hashing password');
    const salt = await bcrypt.genSalt(10);
    console.log('salt: ' + salt)
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log(hashedPassword);
    return hashedPassword;
}

// Comparing password
async function comparePassword(inputPw, hashPw) {
    return await bcrypt.compare(inputPw, hashPw);
}

// Adding user to the json file
async function addUser(username, password, email, phone, city, region, fullName) {
    const hashedPassword = await hashPassword(password);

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

async function getUserID(username) {
    const user = await User
        .findOne({ username: username })
        .exec();
    return user._id;
}

async function getUserInfo(username) {
    const user = await User
        .findOne({ username: username })
        .exec();
    return user;
}

async function sendMessage(sender, receiver, message) {
    const senderName = await User
        .findOne({ username : sender })
        .exec();
    const receiverName = await User
        .findOne({ username: receiver })
        .exec();
    const messageContent = new Message({ sender: senderName.username, receiver: receiverName.username, message: message });
    try {
        await messageContent.save();
        return { success: true, message: 'Message sent successfully' };
    } catch (error) {
        console.error('Error sending message', error);
        return { success: false, message: 'Error sending message' };
    }
}

async function fetchMessages(username) {
    const user = await User
        .findOne({ username: username })
        .exec();
    const messages = await Message
        .find({ receiver: user.username })
        .exec();
    return messages;
}

module.exports = { addUser, hashPassword, comparePassword, getUserID, getUserInfo, sendMessage, fetchMessages, User };
```
# Strengths
Use of Mongoose for Schema Definition: The code uses Mongoose to define schemas for User and Message, which is a good practice for structuring and validating data in MongoDB.

Password Hashing: The code includes functions for hashing passwords using bcryptjs, which is essential for securely storing user passwords.

Modular Design: The code is modular, with separate functions for different tasks (e.g., hashing passwords, defining schemas). This makes the code more maintainable and easier to understand.

# Areas for improvement
Consistent Naming: The hashedPassword field in the userSchema is correctly named, but the commented-out code uses password.

Error Handling: The code does not include error handling for database operations. Adding try-catch blocks around database operations can help manage errors gracefully.

Code Comments: While there are some comments, adding more descriptive comments explaining the purpose of each function and schema can improve code readability.

# User controller

``` javascript
require ('dotenv').config();  
const { addUser, User, comparePassword, getUserID, sendMessage, fetchMessages } = require('../model/user');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    const { username, password, email, phone, city, region, fullName } = req.body;
    try {
        const result = await addUser(username, password, email, phone, city, region, fullName);
        if (result.success) {
            res.status(201).send(result.message);
        } else {
            res.status(400).send(result.message);
        } 
    } catch (error) {
        res.status(500).send('error');
    }
    
};

const loginUser =  async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username: username });

        // Checking if user exists
        if (!user) {
            res.status(400).send('user not found');
            return;
        }
        // Password checking
        const passwordMatch = await comparePassword(password, user.hashedPassword);
        if (passwordMatch) {
            // JWT token creation
            const JWTtoken = jwt.sign({ id: user._id, username: user.username }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '3h' });
            res.status(200).send({ message: 'login successful', JWTtoken });
        } else {
            res.status(400).send('password or username incorrect');
        }
    } catch (error) {
        res.status(500).send('error: ' + error);
    }
}

const getUserByName = async (req, res) => {
    const username = req.body.username;
    const id = await getUserID(username);
    if (!id) {
        red.status(400).send('user not found');
    } else {
        res.status(200).send(id);
    }
}

const sendMessageToUser = async (req, res) => {
    const { sender, receiver, message } = req.body;
    try {
        const result = await sendMessage(sender, receiver, message);
        if (result.success) {
            res.status(201).send(result.message);
        } else {
            res.status(400).send(result.message);
        }
    } catch (error) {
        res.status(500).send('error: ' + error);
    }
}

const fetchMessagesByUser = async (req, res) => {
    const username = req.body.username;
    const messages = await fetchMessages(username);
    if (!messages) {
        res.status(400).send('no messages found');
    } else {
        res.status(200).send(messages);
    }
}

module.exports = { registerUser, loginUser, getUserByName, sendMessageToUser, fetchMessagesByUser };
```

# Strengths

Use of Asynchronous Functions: The code uses async and await for asynchronous operations, which makes the code more readable and easier to manage.

Modular Design:The code is modular, with separate functions for different tasks (e.g., registerUser, loginUser, getUserByName). This makes the code more maintainable and easier to understand.

JWT Token Generation: The loginUser function generates a JWT token upon successful login, which is a good practice for authentication.

Environment Variables: The code uses environment variables for sensitive information like the JWT secret, which is a good security practice.

# Areas for improvement

Error Handling: The error messages in the catch blocks are generic. Providing more specific error messages can help with debugging.
The getUserByName function has a typo (red.status instead of res.status).

Consistent Response Structure: Ensure that all responses follow a consistent structure. For example, always send a JSON object with a message field, even for error responses.

Code Comments: Adding more descriptive comments explaining the purpose of each function and key parts of the code can improve readability.

Validation: Add validation for the request body to ensure that all required fields are present and valid.

Security: Ensure that sensitive information is not logged or exposed in error messages.

# Also written:

# JWT validation middleware

``` javascript
require('dotenv').config(); 
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if(!token) {
        return res.status(403).send('A token is required for authentication');
    }
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
    } catch (err) {
        return res.status(401).send('Invalid token');
    }
    return next();
}

module.exports = verifyToken;
```

# User routes with some routes already protected with JWT validation

``` javascript
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, sendMessageToUser, fetchMessagesByUser } = require('../controllers/userController');
const verifyToken = require('../middleware/verifyToken');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/getUserID', verifyToken, getUserByName);
router.post('/sendMessage', verifyToken, sendMessageToUser);
router.get('/fetchMessages', verifyToken, fetchMessagesByUser);

module.exports = router;
```
