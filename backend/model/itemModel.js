const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the ItemData schema
const itemDataSchema = new Schema({
  seller_name: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  condition: { type: String, required: true },
  location: { type: locationSchema, required: true },
  categories: { type: categorySchema, required: true },
  images: { type: [String], default: [] },  // Array of image URLs
  tags: { type: [String], default: [] }     // Array of tags
});

// Create the Mongoose model
const Item = mongoose.model('Item', itemDataSchema);

module.exports = Item;
