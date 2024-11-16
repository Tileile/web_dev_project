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

const validateMainCategory = async (category) => {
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


const validateSubCategory1 = async (category, sub) => {
  console.log(category, sub)
try {
  // Query the Region collection for the specified region
  const categoryExists = await Category.exists({name:category, 'subcategories.name':sub});
  //
  //console.log("exists", regionExists)
  // Check if the region exists and the city is part of that region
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


const validateSubCategory2 = async (category, sub, sub2) => {
  console.log(category, sub, sub2)
try {
  // Query the Region collection for the specified region
  const categoryExists = await Category.exists({name:category, 
    'subcategories.name':sub, 'subcategories.subcategories.name': sub2});
  //
  //console.log("exists", regionExists)
  // Check if the region exists and the city is part of that region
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
  isSubCategory1, 
  isSubCategory2, 
  isCategory, 
  validateLocationData,
  validateMainCategory,
  validateSubCategory1,
  validateSubCategory2
};
