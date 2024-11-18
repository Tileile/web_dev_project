const express = require('express')
const router = express.Router();
const {
    getAllCategories,
} = require("../controllers/categoryControllers")

router.get('/', getAllCategories)

module.exports = router;