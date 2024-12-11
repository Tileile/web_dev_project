const Category = require('../model/categoryModel');
const mongoose = require('mongoose');
const { handleErrorResponse } = require('../utils/customError');

// GET /api/categories // gets all category listings
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.status(200).json(categories);
  } catch (error) {
    handleErrorResponse(res, error, "Failed to retrieve categories" )
  }
};


module.exports = { 
  getAllCategories
}
