const express = require('express')
const router = express.Router();

const {
    getItemsByUserId,
    deleteAlltemsByUserId
} = require("../controllers/itemController")
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken');

// GET /api/profile/items/:userId
router.get('/items/:userId', getItemsByUserId)

router.use(authenticate, checkRefreshToken)
// DELETE /api/profile/items/
router.delete('/items/', deleteAlltemsByUserId)
module.exports =  router;

