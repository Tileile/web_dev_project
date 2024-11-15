const express = require('express')
const router = express.Router();
const {
    getAllItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,

  } = require("../controllers/itemController")

router.get('/', getAllItems)
router.get('/:itemId', getItemById)
router.post("/", createItem)
router.put('/:itemId', updateItem)
router.delete('/:itemId', deleteItem)

module.exports =  router;

