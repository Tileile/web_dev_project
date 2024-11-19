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