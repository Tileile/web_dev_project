const { addUser, User, comparePassword, getUserID } = require('../model/user');
const fs = require('fs');

const registerUser = async (req, res) => {
    const { username, password, email, fullName } = req.body;
    try {
        const result = await addUser(username, password, email, fullName);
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
            res.status(200).send('login successful');
        } else {
            res.status(400).send('password or username incorrect');
        }
    } catch (error) {
        res.status(500).send('error');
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

module.exports = { registerUser, loginUser, getUserByName };