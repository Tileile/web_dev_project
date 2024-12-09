const express = require('express')
const router = express.Router()
const {
  getAllLocations
} = require("../controllers/locationControllers")

// GET /api/locations
/**
 * @swagger
 * /api/locations:
 *   get:
 *     summary: Get all locations
 *     tags: [Locations]
 *     responses:
 *       200:
 *         description: A list of all locations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Location'
 *       500:
 *         description: Failed to retrieve locations
 */
router.get('/', getAllLocations)

module.exports = router