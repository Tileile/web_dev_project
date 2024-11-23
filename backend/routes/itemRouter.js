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

// for getting single item data
router.get('/:itemId', getItemById)

router.use(authenticate, checkRefreshToken)
//for creating item listing in db, add verify token middleware
router.post("/", upload.array('images', 5), createItem)
//for modifying item listing, add verify token middleware
router.put('/:itemId', upload.array('images', 5), updateItem)
// for deleting item listing, add verify token middleware
router.delete('/:itemId', deleteItem)




//for testing, add some admin auth middleware
router.get('/', getAllItems)

module.exports = router;

