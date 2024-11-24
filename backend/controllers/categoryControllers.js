const {getCategories} = require('../utils/category');
const mongoose = require('mongoose');
const { handleErrorResponse } = require('../utils/customError');

// GET /categories // gets all category listings
const getAllCategories = async (req, res) => {
  try {
    const categories = await getCategories();
    res.status(200).json(categories);
  } catch (error) {
    handleErrorResponse(res, error, "Failed to retrieve categories" )
  }
};


module.exports = { 
  getAllCategories
}
