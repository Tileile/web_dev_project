require('dotenv').config();
const { hashPassword, addUser, User, comparePassword, getUserID, deleteUser, updateUser, fetchUserInfo } = require('../model/user');

const Token = require('../model/tokenModel');
const jwt = require('jsonwebtoken');


const registerUser = async (req, res) => {
    const { username, password, email, phone, city, region, fullName } = req.body;
    try {
        const hashedPassword = await hashPassword(password);
        const result = await addUser(username, hashedPassword, email, phone, city, region, fullName);
        if (result.success) {
            res.status(201).send(result.message);
        } else {
            res.status(400).send(result.message);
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
            res.status(400).send({ error: "User not found" });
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

const getUserByName = async (req, res) => {
    const { username } = req.body;
    const id = await getUserID(username);
    if (!id) {
        red.status(400).send('user not found');
    } else {
        res.status(200).send(id);
    }
}

const getUserInfo = async (req, res) => {
    const { username } = req.body;
    const user = await fetchUserInfo(username);
    if (!user) {
        res.status(400).send({ error: 'user not found' });
    } else {
        res.status(200).send(user);
    }
}

const userDelete = async (req, res) => {
    const { username } = req.user.username;
    const result = await deleteUser(username);
    if (result.success) {
        res.status(200).send(result.message);
    } else {
        res.status(400).send(result.message);
    }
}

const userUpdate = async (req, res) => {
    const { username } = req.user.username;
    const { email, phone, city, region, fullName } = req.body;
    const result = await updateUser(username, email, phone, city, region, fullName);
    if (result.success) {
        res.status(200).send(result.message);
    } else {
        res.status(400).send(result.message);
    }
}

// moved to messageController.js

/* const sendMessageToUser = async (req, res) => {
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

const fetchMessagesByUser = async (req, res) => {
    const username = req.body.username;
    const messages = await fetchChatrooms(username);
    if (!messages) {
        res.status(400).send('no messages found');
    } else {
        res.status(200).send(messages);
    }
} */

const getCurrentUser = async (req, res) => {
    const { username } = req.user;
    const user = await fetchUserInfo(username);
    if (!user) {
        res.status(400).send({ error: 'user not found' });
    } else {
        res.status(200).send(user);
    }
}

const logoutUser = async (req, res) => {
    res.clearCookie('refreshToken');
    res.clearCookie('accessToken');

    res.status(204).send();
};

module.exports = { registerUser, loginUser, getUserByName, userDelete, userUpdate, getUserInfo, getCurrentUser, logoutUser };