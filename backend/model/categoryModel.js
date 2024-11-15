const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the Category schema
const categorySchema = new Schema({
    mainCategory: { type: String, required: true },
    subCategory1: { type: String, required: true },
    subCategory2: { type: String, required: true }
  });

  // Create the Mongoose model
const Category = mongoose.model('Category', categorySchema);

module.exports = {Category, categorySchema};