const fs = require('fs');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

/* data model
"user": {
    "username": "",
    "hashedPassword": ""
    "email": "",
    "phone": "",
    "city": "",
    "region": ""
}
*/
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    hashedPassword: { type: String, required: true },
    email: { type: String, required: true },
    fullName: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);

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
async function addUser(username, password, email, fullName) {
    const hashedPassword = await hashPassword(password);

    const user = new User({
        username: username,
        hashedPassword: hashedPassword,
        email: email,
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

module.exports = { addUser, hashPassword, comparePassword, getUserID, User };
