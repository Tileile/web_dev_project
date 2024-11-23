const itemService = require('../services/ItemService');

// GET /search
// Get items by query, category and location, sort by timestamp or price
// and limit amount of listings fetched. All options can be omitted, 
// including query, to search by category and/or location for example

const getItemsByQuery = async (req, res) => {
  try {
    const queryParams = req.query; // Keep raw query params
    const { items, totalItems } = await itemService.searchItems(queryParams);

    if (items.length > 0) {
      res.json({ items, totalItems });
    } else {
      res.status(200).json({ message: "No items found for the given query." });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

module.exports = {
  getItemsByQuery
};