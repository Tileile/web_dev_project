const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the Location schema
const locationSchema = new Schema({
    city: { type: String, required: true },
    region: { type: String, required: true },
    zipCode: { type: String, required: true }
  });

// Create the Mongoose model
const Item = mongoose.model('Location', locationSchema);

module.exports = Item;