const Item = require('../model/itemModel');
const {validateLocationData} = require('../model/validatorFunctions')

// GET /items
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve items" });
  }
};

// POST /blogs
const createItem = async (req, res) => {
  try {
    const {location} = req.body;
    console.log(location)
    const isValidLocation = await validateLocationData(location.city, location.region);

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
const getItemById = (req, res) => {
  const itemId = req.params.itemId;
  const item = Item.findById(itemId);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: "Item not found" });
  }
};

// PUT /items/:itemId
const updateItem = (req, res) => {
  const itemId = req.params.itemId;
  const updatedItem = Item.updateOneById(itemId, { ...req.body }); // Spread the req.body object

  if (updatedItem) {
    res.json(updatedItem);
  } else {
    // Handle update failure (e.g., item not found)
    res.status(404).json({ message: "Item not found" });
  }
};

// DELETE /items/:itemId
const deleteItem = (req, res) => {
  const itemId = req.params.itemId;
  const isDeleted = Item.deleteOneById(itemId);

  if (isDeleted) {
    res.json({ message: "Item deleted successfully" });
  } else {
    // Handle deletion failure (e.g., item not found)
    res.status(404).json({ message: "Item not found" });
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
