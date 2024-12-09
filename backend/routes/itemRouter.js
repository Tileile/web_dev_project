const express = require('express')
const upload = require('../middleware/multerConfig'); // Path to multerConfig.js
const router = express.Router();
const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require("../controllers/itemController")
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken');

// /api/item/

/**
 * @swagger
 * /api/item/{itemId}:
 *   get:
 *     summary: Get a single item by ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: itemId
 *         schema:
 *           type: string
 *         required: true
 *         description: The item ID
 *     responses:
 *       200:
 *         description: The item description by ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Invalid item ID format
 *       404:
 *         description: Item not found
 *       500:
 *         description: Error retrieving item
 */
router.get('/:itemId', getItemById)

// Middleware to authenticate and check refresh token
router.use(authenticate, checkRefreshToken)

/**
 * @swagger
 * /api/item:
 *   post:
 *     summary: Create a new item
 *     tags: [Items]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               metadata:
 *                 type: string
 *                 description: JSON string containing item metadata
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Item created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Invalid request or malformed metadata JSON
 *       403:
 *         description: User payload missing
 *       500:
 *         description: Failed to create item
 */
router.post("/", upload.array('images', 5), createItem)

/**
 * @swagger
 * /api/item/{itemId}:
 *   put:
 *     summary: Update an existing item
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: itemId
 *         schema:
 *           type: string
 *         required: true
 *         description: The item ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               metadata:
 *                 type: string
 *                 description: JSON string containing item metadata
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: Item updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Invalid request, malformed metadata JSON, or invalid item ID format
 *       403:
 *         description: Access denied or user payload missing
 *       404:
 *         description: Item not found
 *       500:
 *         description: Failed to update item
 */
router.put('/:itemId', upload.array('images', 5), updateItem)

/**
 * @swagger
 * /api/item/{itemId}:
 *   delete:
 *     summary: Delete an item by ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: itemId
 *         schema:
 *           type: string
 *         required: true
 *         description: The item ID
 *     responses:
 *       204:
 *         description: Item deleted successfully
 *       400:
 *         description: Invalid item ID format
 *       403:
 *         description: Access denied
 *       404:
 *         description: Item not found
 *       500:
 *         description: Failed to delete item
 */
router.delete('/:itemId', deleteItem)

/**
 * @swagger
 * /api/item:
 *   get:
 *     summary: Get all items
 *     tags: [Items]
 *     responses:
 *       200:
 *         description: List of all items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       500:
 *         description: Failed to fetch all items
 */
router.get('/', getAllItems)

module.exports = router;