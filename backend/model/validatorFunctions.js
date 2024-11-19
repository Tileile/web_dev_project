const fs = require('fs')

const conditions = ["new", "like new", "used", "worn", "broken", "-"]
function isCondition(condition) {
  if (conditions.includes(condition))
    return true;
  else
    return false;
}

const Region = require('./regionModel'); // Import your Region model

const validateLocationData = async (city, region) => {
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
    return false; // In case of an error, consider the location invalid
  }
};


module.exports = { 
  isCondition, 
  validateLocationData,
};

/*
validateMainCategory,
validateSubCategory1,
validateSubCategory2
*/