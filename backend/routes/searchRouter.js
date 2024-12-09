const express = require('express');
const router = express.Router();
const { getItemsByQuery } = require("../controllers/searchControllers");
/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Search for items by query, category, and location.
 *     description: |
 *       Get items by a search query, category, location (city, region), 
 *       and sort options (by timestamp, price, etc.). All fields are optional 
 *       and can be omitted. The result is paginated based on `limit` and `page` parameters.
 *     parameters:
 *       - in: query
 *         name: query
 *         required: false
 *         schema:
 *           type: string
 *         description: Search term (e.g., item title or description).
 *         example: "Winter Jacket"
 *       - in: query
 *         name: condition
 *         required: false
 *         schema:
 *           type: string
 *         description: Condition of the item (e.g., new, used).
 *         example: "new"
 *       - in: query
 *         name: city
 *         required: false
 *         schema:
 *           type: string
 *         description: City to filter items by.
 *         example: "Rovaniemi"
 *       - in: query
 *         name: region
 *         required: false
 *         schema:
 *           type: string
 *         description: Region to filter items by.
 *         example: "Lapland"
 *       - in: query
 *         name: mainCategory
 *         required: false
 *         schema:
 *           type: string
 *         description: Main category to filter items by.
 *         example: "Apparel & Accessories"
 *       - in: query
 *         name: subCategory1
 *         required: false
 *         schema:
 *           type: string
 *         description: Sub-category 1 to filter items by.
 *         example: "Clothing"
 *       - in: query
 *         name: subCategory2
 *         required: false
 *         schema:
 *           type: string
 *         description: Sub-category 2 to filter items by.
 *         example: "Outerwear"
 *       - in: query
 *         name: sortOrder
 *         required: false
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         default: desc
 *         description: Sort order for results (ascending or descending).
 *       - in: query
 *         name: sortBy
 *         required: false
 *         schema:
 *           type: string
 *           enum: [price, createdAt, views, title]
 *         default: createdAt
 *         description: Field to sort the results by.
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items to return per page.
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination.
 *     responses:
 *       200:
 *         description: A list of items matching the search query and filters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Item'
 *                 totalItems:
 *                   type: integer
 *                   description: Total number of items matching the query.
 *       400:
 *         description: Invalid query parameters (e.g., missing or incorrect).
 *       500:
 *         description: Internal server error.
 *     tags:
 *       - Search
 */

// GET /api/search
router.get('/', getItemsByQuery);

module.exports = router;

