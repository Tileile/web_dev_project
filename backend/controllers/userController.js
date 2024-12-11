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
        red.status(400).json('user not found');
    } else {
        res.status(200).json(id);
    }
}

// get user info by username, used in front-end to display seller information
const getUserInfo = async (req, res) => {
    const { username } = req.body;
    try {
        const user = await fetchUserInfo(username);
        if (!user) {
            res.status(400).json({ error: 'user not found' });
        } else {
            res.status(200).json(user);
        }
    } catch (error) {
        res.status(500).json('error: ' + error);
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
        res.status(400).json({ error: 'user not found' });
    } else {
        res.status(200).json(user);
    }
}

// log user out, clear cookies
const logoutUser = async (req, res) => {
    res.clearCookie('refreshToken');
    res.clearCookie('accessToken');

    res.status(204).send();
};

module.exports = { registerUser, loginUser, getUserByName, userDelete, userUpdate, getUserInfo, getCurrentUser, logoutUser };