const express = require('express')
const router = express.Router();

const {
getItemsByQuery
} = require("../controllers/searchControllers")

// GET /api/search 
router.get('/', getItemsByQuery)

module.exports =  router;
