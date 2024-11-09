const { addUser, hashPassword, comparePassword } = require('../model/user');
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
    const {username, password} = req.body;
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const user = users.find(user => user.username === username);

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
}

module.exports = { registerUser, loginUser };