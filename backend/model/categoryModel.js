const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the Categories schema
const categorySchema = new Schema({
    mainCategory: { type: String, required: true },
    subCategory1: { type: String, required: true },
    subCategory2: { type: String, required: true }
  });

  // Create the Mongoose model
const Category = mongoose.model('Item', categorySchema);

module.exports = Item;