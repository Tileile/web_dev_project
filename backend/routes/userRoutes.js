const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName, userDelete, userUpdate, sendMessageToUser, fetchMessagesByUser, getUserInfo } = require('../controllers/userController');
const {authenticate, checkRefreshToken} = require('../middleware/verifyToken');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.use(authenticate, checkRefreshToken)
router.post('/getUserID',  getUserByName);
router.post('/deleteUser', userDelete);
router.post('/updateUser', userUpdate);
router.post('/sendMessage', sendMessageToUser);
router.get('/fetchMessages', fetchMessagesByUser);
router.get('/getUserInfo', getUserInfo);

module.exports = router;