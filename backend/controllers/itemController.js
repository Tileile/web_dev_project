const Item = require('../model/itemModel');
//const { validateLocation } = require('../model/location')
//const { isCategory } = require('../model/category')
const ItemService = require('../services/ItemService')
const mongoose = require('mongoose')
const path = require('path')


// GET /api/item
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve items" });
  }
};

//POST /api/item/
const createItem = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(403).json({ message: "No user payload" });
    }

    const metadata = JSON.parse(req.body.metadata);
    const imagePaths = req.files.map(file => path.normalize(file.path).replace(/\\/g, '/')); // Normalize image paths

    // Delegate business logic to a service
    const newItem = await ItemService.createItem(user, metadata, imagePaths);

    res.status(201).json({newItem});
  } catch (error) {
    res.status(400).json({ message: "Failed to create item", error: error.message });
  }
};

// GET /api/item/:itemId
const getItemById = async (req, res) => {
  const { itemId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }

  try {
    const item = await Item.findById(itemId);

    if (item) {
      res.status(200).json(item);
    } else {
      res.status(404).json({ message: "item not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve item" });
  }
};


// PUT /api/item/:itemId
const updateItem = async (req, res) => {
  const { itemId } = req.params;

  // Validate itemId
  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }

  try {
    const metadata = JSON.parse(req.body.metadata);
    const imagePaths = req.files.map(file => path.normalize(file.path).replace(/\\/g, '/')); // Normalize image paths

    // Delegate update logic to the service layer
    const updatedItem = await ItemService.updateItem(itemId, req.user, metadata, imagePaths);

    if (updatedItem) {
      res.status(200).json(updatedItem);
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to update item", error: error.message });
  }
};

//DELETE /api/item/:itemId
const deleteItem = async (req, res) => {
  const { itemId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid Item ID" });
  }

  try {
    await ItemService.deleteItem(itemId, req.user);
    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message || "Failed to delete item" });
  }
};

// GET /api/profile/items/:userId
const getItemsByUserId = async (req, res) => {
  const { userId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ message: "Invalid User ID" });
  }

  try {
    const items = await ItemService.getItemsByUserId(userId);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve items", error: error.message });
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getItemsByUserId
};
