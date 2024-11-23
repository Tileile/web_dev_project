const mongoose = require('mongoose');
const { Schema } = mongoose;


const locationSchema = new Schema({
  region: { type: String, required: true, unique: true }, // Region name
  cities: { type: [String], required: true } // Array of cities
});

// Create the Mongoose model
const Location = mongoose.model('Location', locationSchema);

module.exports = Location;