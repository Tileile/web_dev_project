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

// Adding user to the database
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

async function fetchUserInfo(username) {
    const user = await User
        .findOne({ username: username })
        .select('-hashedPassword')
        .exec();
    return user;
}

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