const express = require('express')
const router = express.Router();

const {
    getAllCategories,
} = require("../controllers/categoryControllers")

// /api/categories/
router.get('/', getAllCategories)

module.exports = router;