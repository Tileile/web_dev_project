const express = require('express')
const router = express.Router();

const {
    getItemsByUserId
} = require("../controllers/itemController")

// /api/profile/items/:userId
router.get('/items/:userId', getItemsByUserId)

module.exports =  router;

