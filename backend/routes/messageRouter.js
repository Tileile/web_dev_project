const express = require('express');
const router = express.Router();

const { fetchChatroomMsgs, fetchChatroomsByUser, sendMessageToUser } = require('../controllers/messageController');
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken');

router.use(authenticate, checkRefreshToken);
router.post('/fetchChatrooms', fetchChatroomsByUser);
router.post('/fetchChatroomMessages', fetchChatroomMsgs);
router.post('/sendMessage', sendMessageToUser);


module.exports = router;