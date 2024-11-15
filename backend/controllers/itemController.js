const Item = require('../model/item');

// GET /items
const getAllItems = (req, res) => {
  const items = Item.getAll();
  res.json(items);
};

// POST /items
const createItem = (req, res) => {
  const newItem = Item.addOne({ ...req.body }); // Spread the req.body object

  if (newItem) {
    res.json(newItem);
  } else {
    // Handle error (e.g., failed to create item)
    res.status(500).json({ message: "Failed to create item" });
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

const getItemsByCategory = (req, res) => {
  const category = req.params.category;
  const items = Item.getAllByCategory(category)
  if (items)
      res.json(items)
  else
      res.status(404).json({message:"No items in category."})
}



module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getItemsByCategory
};
