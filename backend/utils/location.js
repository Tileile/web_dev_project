const Location = require('../model/locationModel');

// GET  /api/regions
async function getLocations(){
    return await Location.find({}).sort({ createdAt: -1 });
}

const validateLocation = async (city, region) => {
  try {
    // Query the Location collection for the specified region
    const locationExists = await Location.exists({name:region, cities:city});
    //
    // Check if the region exists and the city is part of that region
    if (locationExists) {
      return true; // Location is valid
    } else {
      return false; // Invalid location
    }
  } catch (error) {
    console.error("Error validating location:", error);
    return false; // Error, consider the location invalid
  }
};

module.exports = { 
    validateLocation,
    getLocations
  };

