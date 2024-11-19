const Item = require('../model/itemModel');
const {
  validateLocationData, 
} = require('../model/validatorFunctions')

const {isCategory} = require('../model/category')
const mongoose = require('mongoose')
// GET /items
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve items" });
  }
};

// POST /items
const createItem = async (req, res) => {
  try {
    const {city, region, mainCategory, subCategory1, subCategory2} = req.body;
    //needs also category validation and condition validation, and user authentication
    const isValidLocation = await validateLocationData(city, region);
    const isValidMainCategory = await isCategory(mainCategory); //validateMainCategory(mainCategory)
    const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);//validateSubCategory1(mainCategory, subCategory1);
    const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);//validateSubCategory2(mainCategory, subCategory1, subCategory2)
    console.log("isSub2:", isValidSubCategory2)
    console.log(isValidMainCategory)
    if (isValidLocation) {
      console.log("Location is valid!");
      const newItem = await Item.create({ ...req.body });
      res.status(201).json(newItem);
    } else {
      console.log("Invalid location data!");
      res.status(400).json({ message: "Location is not valid"});
    }

  } catch (error) {
    res.status(400).json({ message: "Failed to create item", error: error.message });
  }
};

// GET /items/:itemId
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


// PUT /items/:itemId
const updateItem = async (req, res) => {
  const { itemId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid item ID" });
  }

  try {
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

// DELETE /items/:itemId
const deleteItem = async (req, res) => {
  const { itemId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(itemId)) {
    return res.status(400).json({ message: "Invalid Item ID" });
  }

  try {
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

// GET /items/user/:userId
const getItemsByUserId = async (req, res) => {
  const { userId } = req.params;

  if (false){// use when user id implemented(!mongoose.Types.ObjectId.isValid(userId)) {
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
