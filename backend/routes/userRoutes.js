const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, sendMessageToUser, fetchMessagesByUser, getUserInfo } = require('../controllers/userController');
const verifyToken = require('../middleware/verifyToken');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/getUserID', verifyToken, getUserByName);
router.post('/sendMessage', verifyToken, sendMessageToUser);
router.get('/fetchMessages', verifyToken, fetchMessagesByUser);
router.get('/getUserInfo', verifyToken, getUserInfo);

module.exports = router;