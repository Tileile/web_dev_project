const mongoose = require('mongoose');
const { Schema } = mongoose;


const regionSchema = new Schema({
  name: { type: String, required: true, unique: true }, // Region name
  cities: { type: [String], required: true } // Array of cities
});

// Create the Mongoose model
const Region = mongoose.model('Region', regionSchema);

module.exports = {Region, regionSchema};