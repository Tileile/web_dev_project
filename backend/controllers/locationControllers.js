const { getLocations } = require('../utils/location')
const mongoose = require('mongoose')
const { handleErrorResponse } = require('../utils/customError');

// GET /regions // gets all locations listings
const getAllLocations = async (req, res) => {
    try {
      const locations = await getLocations();
      res.status(200).json(locations);
    } catch (error) {
      handleErrorResponse(res, error, "Failed to retrieve locations")
    }
  };

  module.exports = {getAllLocations}