const Item = require('../model/itemModel');
const ItemService = require('../services/ItemService')
const path = require('path')
const { handleErrorResponse } = require('../utils/customError')

// GET /api/item
const getAllItems = async (req, res) => {
  try {
    const items = await ItemService.getAllItems();
    res.status(200).json(items);
  } catch (error) {
    handleErrorResponse(res, error, "Failed to fetch all items");
  }
};

// POST /api/item/
const createItem = async (req, res) => {
  try {
    const user = req.user;

    if (!req?.body?.metadata) {
      res.status(400).json({ message: "Invalid request" });
    }
    let metadata;
    try {
      metadata = JSON.parse(req.body.metadata);
    } catch (err) {
      return res.status(400).json({ error: "Malformed metadata JSON." });
    }
    const imagePaths = req.files.map(file => path.normalize(file.path).replace(/\\/g, '/')); // Normalize image paths

    // Delegate business logic to a service
    const newItem = await ItemService.createItem(user, metadata, imagePaths);

    res.status(201).json(newItem);
  } catch (error) {
    handleErrorResponse(res, error, "Failed to create item");
  }
};

// GET /api/item/:itemId
const getItemById = async (req, res) => {
  const { itemId } = req.params;
  try {
    const item = await ItemService.getItemById(itemId);
    res.status(200).json(item);
  }
  catch (error) {
    handleErrorResponse(res, error, "Failed to retrieve item")
  }
};


// PUT /api/item/:itemId
const updateItem = async (req, res) => {
  const { itemId } = req.params;
  try {
    if (!req?.body?.metadata || !itemId) {
      res.status(400).json({ message: "Invalid request" });
    }
    let metadata;
    try {
      metadata = JSON.parse(req.body.metadata);
    } catch (err) {
      return res.status(400).json({ error: "Malformed metadata JSON." });
    }
    // Get image paths from the request
    const imagePaths = req.files.map(file => path.normalize(file.path).replace(/\\/g, '/')); // Normalize image paths

    // Delegate update logic to the service layer
    const updatedItem = await ItemService.updateItem(itemId, req.user, metadata, imagePaths);
    res.status(200).json(updatedItem);

  } catch (error) {
    handleErrorResponse(res, error, "Failed to update item")
  }
};

//DELETE /api/item/:itemId
const deleteItem = async (req, res) => {
  const { itemId } = req.params;
  try {
    await ItemService.deleteItem(itemId, req.user);
    res.status(204).json({ message: "Item deleted successfully" });
  } catch (error) {
    handleErrorResponse(res, error, "Failed to delete item")
  }
};


// GET /api/profile/items/:userId
const getItemsByUserId = async (req, res) => {
  const { userId } = req.params;

  try {
    const items = await ItemService.getItemsByUserId(userId);
    if (items.length === 0) {
      return res.status(404).json({ message: "Items not found" });
    }
    res.status(200).json(items);
  } catch (error) {
    handleErrorResponse(res, error, "Failed to retrieve items from user")
  }
};
// DELETE /api/profile/items/
const deleteAlltemsByUserId = async (req, res) => {
  const user = req.user
  try {
    await ItemService.deleteItemsByUserId(user)
    res.status(204).send();
  }
  catch (error) {
    handleErrorResponse(res, error, "Failed to delete items from user.")
  }
}

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getItemsByUserId,
  deleteAlltemsByUserId
};
