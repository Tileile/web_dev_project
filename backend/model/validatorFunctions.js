const fs = require('fs')
/*test functions
console.log(isCondition('new'))
console.log(isCategory("Animals & Pet Supplies"))
console.log(isSubCategory1("Animals & Pet Supplies", 'Live Animals'));
console.log(isSubCategory2("Animals & Pet Supplies", 'Pet Supplies', 'Pet Sunscreen'))
*/
const categories = getCategories();

//get all categories and subcategories from categories3.json file
function getCategories() {
  try {
    const categories = JSON.parse(fs.readFileSync('./categories3.json', 'utf-8')); // Read the file as a string
    return categories;
  }
  catch (error) {
    console.error('Error reading file', error);
    return {"message":"Error reading file."};
  }
}

function isCategory(category) {
  if (!categories[category])
    return false
  else
    return true;
}

function isSubCategory1(category, subCategory) {
  if (!categories[category]?.[subCategory] && !(subCategory == "-"))
    return false
  else
    return true;
}

function isSubCategory2(category, subCategory1, subCategory2) {
  if (!categories[category]?.[subCategory1]?.[subCategory2] && !(subCategory2 == "-"))
    return false
  else
    return true;
}

const conditions = ["new", "like new", "used", "worn", "broken"]
function isCondition(condition) {
  if (conditions.includes(condition) || condition == "-")
    return true;
  else
    return false;
}

const {Region} = require('./regionModel'); // Import your Region model

const validateLocationData = async (city, region) => {
    console.log(region, city)
  try {
    // Query the Region collection for the specified region
    const regionEntry = await Region.findOne({ name: region });
    console.log(regionEntry)
    // Check if the region exists and the city is part of that region
    if (regionEntry && regionEntry.cities.includes(city)) {
      return true; // Location is valid
    } else {
      return false; // Invalid location
    }
  } catch (error) {
    console.error("Error validating location:", error);
    return false; // In case of an error, consider the location invalid
  }
};

// Example usage in an async context
const incomingLocation = {
  city: "Helsinki",
  region: "Uusimaa"
};




module.exports = { isCondition, isSubCategory1, isSubCategory2, isCategory, validateLocationData};
