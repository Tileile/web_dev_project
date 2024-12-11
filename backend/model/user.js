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
    console.log('username: ' + username);
    try {
        const user = await User.findOne({ username: username }).exec();
        if (!user) {
            console.error('User not found');
            return null;
        }
        const userId = user._id;
        return userId;
    } catch (error) {
        console.error('Error getting user ID', error);
        return null;
    }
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
async function deleteUser(userId) {
    try {
        const user = await User.findOne({ _id: userId }).exec();
        await User.deleteOne({ _id: userId }).exec();
        return { success: true, message: 'User deleted successfully' };
    } catch (error) {
        console.error('Error deleting user', error);
        return { success: false, message: err };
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