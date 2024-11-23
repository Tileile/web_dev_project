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

    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: "Failed to create item", error: error.message });
  }
};

/*
// POST /api/item
const createItem = async (req, res) => {
  try {
    const user = req.user
    console.log(user)
    if (!user) {
      return res.status(403).json({ message: "No user payload" });
    }
    const username = user.username
    const userId = user.user_id
    const metadata = JSON.parse(req.body.metadata);
    const { city, region, mainCategory, subCategory1, subCategory2 } = metadata;
    const isValidLocation = await validateLocation(city, region);
    const isValidMainCategory = await isCategory(mainCategory); //validateMainCategory(mainCategory)
    const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);//validateSubCategory1(mainCategory, subCategory1);
    const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);//validateSubCategory2(mainCategory, subCategory1, subCategory2)

    // Get uploaded image path
    const imagePaths = req.files.map(file => path.normalize(file.path).replace(/\\/g, '/')); // Array of file paths

    if (isValidLocation) {
      const newItem = await Item.create({
        ...metadata,
        seller_id: userId,
        seller_name: username,
        images: imagePaths
      });
      res.status(201).json(newItem);
    } else {
      res.status(400).json({ message: "Location is not valid" });
    }

  } catch (error) {
    res.status(400).json({ message: "Failed to create item", error: error.message });
  }
};
*/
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

/*
// PUT /api/item/:itemId
const updateItem = async (req, res) => {
  const { itemId } = req.params;
  const MAX_IMAGES = 5;
  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }

  try {
    //validate that user own the item
    const item = await Item.findById(itemId);
    if (item.seller_name !== req.user.username)
      return res.status(403).json({ message: "No access" });
    const metadata = JSON.parse(req.body.metadata);
    deleteImages(item.images)
    const imagePaths = req.files.map(file => path.normalize(file.path).replace(/\\/g, '/')); // Array of file paths
    const updatedItem = await Item.findOneAndUpdate(
      { _id: itemId },
      {
        ...metadata,
        images: imagePaths
      },
      { new: true }
    );
    if (updatedItem) {
      res.status(200).json(updatedItem);
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to update item" });
  }
};
*/
/*
// DELETE /api/item/:itemId
const deleteItem = async (req, res) => {
  const { itemId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid Item ID" });
  }

  try {

    //validate that user has access to item
    const item = await Item.findById(itemId);
    if (item.seller_name !== req.user.username)
      res.status(403).json({ message: "No access" });
    // Delete image files from the server
    console.log(item.images)
    if (item.images && item.images.length > 0) {
      deleteImages(item.images)
    }
    const deletedItem = await Item.findOneAndDelete({ _id: itemId });
    if (deletedItem) {
      res.status(200).json({ message: "Item deleted successfully" });
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Failed to delete item" });
  }
};

// GET /api/profile/items/:userId
const getItemsByUserId = async (req, res) => {
  const { userId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const items = await Item.find({ seller_id: userId });
    if (items) {
      res.status(200).json(items);
    } else {
      res.status(404).json({ message: "Items not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve item" });
  }
};*/
/*
const deleteImages = (images) => {
  images.forEach(imagePath => {
    const absolutePath = path.resolve(imagePath);
    console.log(absolutePath)
    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath); // Delete the file
    }
  });
}
  */



module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getItemsByUserId
};
