const {getCategories} = require('../model/category');

const mongoose = require('mongoose')

// GET /categories // gets all category listings
const getAllCategories = async (req, res) => {
  try {
    const categories = await getCategories();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve categories" });
  }
};


module.exports = { 
  getAllCategories
}
