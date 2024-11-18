const express = require('express')
const router = express.Router();

const {
getItemsByQuery
} = require("../controllers/searchControllers")

//not working yet, only placeholder
router.get('/', getItemsByQuery)

module.exports =  router;
