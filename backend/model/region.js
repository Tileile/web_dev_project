const Region = require('./regionModel');

// GET  /regions
async function getRegions(){
    return await Region.find({}).sort({ createdAt: -1 });
}

const validateRegion = async (city, region) => {
    console.log(region, city)
  try {
    // Query the Region collection for the specified region
    const regionExists = await Region.exists({name:region, cities:city});
    //
    console.log("exists", regionExists)
    // Check if the region exists and the city is part of that region
    if (regionExists) {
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
    validateRegion,
    getRegions
  };

