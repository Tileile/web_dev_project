const express = require('express')
const router = express.Router()

const {
  getItemsByUserId,
  deleteAlltemsByUserId
} = require("../controllers/itemController")
const { authenticate, checkRefreshToken } = require('../middleware/verifyToken')

// GET /api/profile/items/:userId
/**
 * @swagger
 * /api/profile/items/{userId}:
 *   get:
 *     summary: Get items by user ID
 *     description: Retrieve a list of items from a user
 *     tags: [Profile]
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: The user ID
 *     responses:
 *       200:
 *         description: List of items by user ID
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       400:
 *         description: Invalid user ID format
 *       404:
 *         description: Items not found
 *       500:
 *         description: Failed to retrieve items
 */
router.get('/items/:userId', getItemsByUserId)

router.use(authenticate, checkRefreshToken)

// DELETE /api/profile/items/
/**
 * @swagger
 * /api/profile/items/:
 *   delete:
 *     summary: Delete all items from user logged in
 *     tags: [Profile]
 *     security:
 *     - cookieAuth: []
 *     description: Authentication required, you need to be logged in.
 *     responses:
 *       204:
 *         description: Items deleted successfully
 *       400:
 *         description: Invalid request
 *       403:
 *         description: Access denied
 *       404:
 *         description: Items not found
 *       500:
 *         description: Failed to delete items
 */
router.delete('/items/', deleteAlltemsByUserId)

module.exports = router