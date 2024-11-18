const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, sendMessageToUser, fetchMessagesByUser } = require('../controllers/userController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/getUserID', getUserByName);
router.post('/sendMessage', sendMessageToUser);
router.get('/fetchMessages', fetchMessagesByUser);

module.exports = router;