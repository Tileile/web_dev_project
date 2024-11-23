const { getLocations } = require('../model/location')
const mongoose = require('mongoose')

// GET /regions // gets all locations listings
const getAllLocations = async (req, res) => {
    try {
      const locations = await getLocations();
      res.status(200).json(locations);
    } catch (error) {
      res.status(500).json({ message: "Failed to retrieve locations" });
    }
  };

  module.exports = {getAllLocations}