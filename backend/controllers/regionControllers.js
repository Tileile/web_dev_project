const { getRegions } = require('../model/region')
const mongoose = require('mongoose')

// GET /regions // gets all regions listings
const getAllRegions = async (req, res) => {
    try {
      const regions = await getRegions();
      res.status(200).json(regions);
    } catch (error) {
      res.status(500).json({ message: "Failed to retrieve regions" });
    }
  };

  module.exports = {getAllRegions}