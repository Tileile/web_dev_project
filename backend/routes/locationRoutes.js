const express = require('express')
const router = express.Router();
const {
    getAllLocations
} = require("../controllers/locationControllers")

// GET /api/locations
router.get('/', getAllLocations)

module.exports = router;