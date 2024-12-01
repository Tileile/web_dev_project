const itemService = require('../services/ItemService');
const { handleErrorResponse } = require('../utils/customError')
// GET /api/search
// Get items by query, category and location, sort by timestamp or price
// and limit amount of listings fetched. All options can be omitted, 
// including query, to search by category and/or location for example

const getItemsByQuery = async (req, res) => {
  try {
    const queryParams = req.query; // Keep raw query params
    const { items, totalItems } = await itemService.searchItems(queryParams);

    res.status(200).json({ items, totalItems });
  } catch (error) {
    handleErrorResponse(res, error, "Error in getItemsByQuery.")
  }
};

module.exports = {
  getItemsByQuery
};