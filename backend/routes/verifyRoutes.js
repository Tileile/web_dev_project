const express = require('express');
const router = express.Router();
const {authenticate, checkRefreshToken} = require('../middleware/verifyToken');

router.use(authenticate, checkRefreshToken)

router.post('/token/verify')

module.exports = router