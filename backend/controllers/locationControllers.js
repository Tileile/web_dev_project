const Location = require('../model/locationModel');
const mongoose = require('mongoose')
const { handleErrorResponse } = require('../utils/customError');

// GET /api/locations // gets all location listings
const getAllLocations = async (req, res) => {
    try {
      const locations = await Location.find({})
      res.status(200).json(locations);
    } catch (error) {
      handleErrorResponse(res, error, "Failed to retrieve locations")
    }
  };

  module.exports = {getAllLocations}