const express = require('express')
const router = express.Router();

const {
getItemsByCategory
} = require("../controllers/searchControllers")

//not working yet, only placeholder
//router.get('/:category', getItemsByCategory)

module.exports =  router;
