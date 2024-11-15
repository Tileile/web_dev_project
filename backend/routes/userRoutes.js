const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserByName } = require('../controllers/userController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/getUserID', getUserByName);

module.exports = router;