const fs = require('fs');
const bcrypt = require('bcryptjs');

// Hashing password
async function hashPassword(password) {
    console.log('hashing password');
    const salt = await bcrypt.genSalt(10);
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
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const hashedPassword = await hashPassword(password);

    if (users.find(user => user.username === username)) {
        return {success: false, message: 'username already exists'};
    }

    users.push({ username, hashedPassword, email, fullName });
    console.log("user pushed");
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

    return { success: true, message: 'user added' };
    console.log("returned");

}

module.exports = { addUser, hashPassword, comparePassword };
