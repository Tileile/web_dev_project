const mongoose = require('mongoose');
const { Schema } = mongoose;


// Define the subcategory schema
const subcategorySchema = new Schema({
  name: { type: String, required: true },
  subcategories: [this] //
});

// Category schema
const categorySchema = new Schema({
  name: { type: String, required: true },
  subcategories: [subcategorySchema] // Reference the subcategory schema
});

  // Create the Mongoose model
const Category = mongoose.model('Category', categorySchema);

module.exports = {Category, categorySchema};