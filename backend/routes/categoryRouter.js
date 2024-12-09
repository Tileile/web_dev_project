const express = require('express')
const router = express.Router()

const {
  getAllCategories,
} = require("../controllers/categoryControllers")

// /api/categories/
/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: A list of all categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 *       500:
 *         description: Failed to retrieve categories
 */
router.get('/', getAllCategories)

module.exports = router