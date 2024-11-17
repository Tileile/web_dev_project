const express = require('express')
const router = express.Router();
const {
    getAllItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
    getItemsByCategory,

  } = require("../controllers/itemController")


router.get('/', getAllItems)
router.get('/:itemId', getItemById)
router.post("/", createItem)
router.put('/:itemId', updateItem)
router.delete('/:itemId', deleteItem)
router.get('/search/:category', getItemsByCategory)


module.exports =  router;

