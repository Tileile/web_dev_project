const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, userUpdate, userDelete, sendMessageToUser, fetchMessagesByUser, getUserInfo, getCurrentUser, logoutUser } = require('../controllers/userController');
const { fetchChatroomMsgs } = require('../controllers/messageController');
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.use(authenticate, checkRefreshToken)
router.post('/getUserID',  getUserByName);
router.post('/deleteUser', userDelete);
router.post('/updateUser', userUpdate);
router.post('/logout', logoutUser);
router.post('/getUserID', getUserByName);
router.post('/sendMessage', sendMessageToUser);
router.post('/fetchMessages', fetchMessagesByUser);
router.post('/fetchChatroomMessages', fetchChatroomMsgs);
router.get('/getUserInfo', getUserInfo);
router.get("/whoami", getCurrentUser);

module.exports = router;