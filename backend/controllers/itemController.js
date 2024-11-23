const Item = require('../model/itemModel');
const { validateLocation } = require('../model/location')
const {isCategory} = require('../model/category')
const mongoose = require('mongoose')

// GET /api/item
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve items" });
  }
};

// POST /api/item
const createItem = async (req, res) => {
  try {    
    const user = req.user
    console.log(user)
    if(!user) {
        return res.status(403).json({message:"No user payload"});
    }
    const username = user.username
    const userId = user.user_id
    const {city, region, mainCategory, subCategory1, subCategory2} = req.body;
    //needs also category validation and condition validation, and user authentication
    const isValidLocation = await validateLocation(city, region);
    const isValidMainCategory = await isCategory(mainCategory); //validateMainCategory(mainCategory)
    const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);//validateSubCategory1(mainCategory, subCategory1);
    const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);//validateSubCategory2(mainCategory, subCategory1, subCategory2)
    if (isValidLocation) {
      const newItem = await Item.create({ ...req.body, seller_id: userId, seller_name:username});
      res.status(201).json(newItem);
    } else {
      res.status(400).json({ message: "Location is not valid"});
    }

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

  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }

  try {
    //validate that user own the item
    const item = await Item.findById(itemId);
    if (item.seller_name !== req.user.username)
      return res.status(403).json({message: "No access"});
    
    const updatedItem = await Item.findOneAndUpdate(
      { _id: itemId },
      { ...req.body },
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
        res.status(403).json({message: "No access"});
    
    const deletedItem = await Item.findOneAndDelete({ _id: itemId });
    if (deletedItem) {
      res.status(200).json({ message: "Item deleted successfully" });
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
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
    const items = await Item.find({seller_id:userId});
    if (items) {
      res.status(200).json(items);
    } else {
      res.status(404).json({ message: "Items not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve item" });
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
