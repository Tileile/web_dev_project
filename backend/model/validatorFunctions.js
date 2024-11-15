const fs = require('fs')

const categories = getCategories();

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
module.exports = { isCondition, isSubCategory1, isSubCategory2, isCategory };
