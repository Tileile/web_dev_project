const fs = require('fs')

const conditions = ["new", "like new", "used", "worn", "broken", "-"]
function isCondition(condition) {
  if (conditions.includes(condition))
    return true;
  else
    return false;
}

const {Region} = require('./regionModel'); // Import your Region model

const validateLocationData = async (city, region) => {
    //console.log(region, city)
  try {
    // Query the Region collection for the specified region
    const regionExists = await Region.exists({name:region, cities:city});
    //
    //console.log("exists", regionExists)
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


const {Category} = require('./CategoryModel'); // Import your Region model

async function isCategory(category){
  //console.log(category)
try {
  // Query the Region collection for the specified region
  const categoryExists = await Category.exists({name:category});
  //
  //console.log("exists", regionExists)
  // Check if the region exists and the city is part of that region
  if (categoryExists) {
    return true; // Location is valid
  } else {
    return false; // Invalid location
  }
} catch (error) {
  console.error("Error validating location:", error);
  return false; // In case of an error, consider the location invalid
}
};


async function isCategory(category, sub) {
  console.log(category, sub)
try {
  // Query the Region collection for the specified region
  const categoryExists = await Category.exists({name:category, 'subcategories.name':sub});
  if (categoryExists) {
    return true; // 
  } else {
    return false; // Invalid category
  }
} catch (error) {
  console.error("Error validating location:", error);
  return false; // In case of an error, consider the category invalid
}
};


async function isCategory(category, sub, sub2){
  console.log(category, sub, sub2)
try {
  // Query the Category collection for the specified mainCategorys subcategory of subcategory
  const categoryExists = await Category.exists({name:category, 
    'subcategories.name':sub, 'subcategories.subcategories.name': sub2});
  if (categoryExists) {
    return true; // 
  } else {
    return false; // Invalid category
  }
} catch (error) {
  console.error("Error validating location:", error);
  return false; // In case of an error, consider the category invalid
}
};


module.exports = { 
  isCondition, 
  validateLocationData,
  isCategory,
};

/*
validateMainCategory,
validateSubCategory1,
validateSubCategory2
*/