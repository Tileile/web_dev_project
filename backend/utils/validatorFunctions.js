const Category = require('../model/categoryModel');
const Location = require('../model/locationModel');
const { throwError } = require('./customError');

/**
 * Validates the details of an item such as location, categories, and condition.
 * If any validation fails, an error is thrown with a specific message and code.
 *
 * @param {string} city - The city of the item's location.
 * @param {string} region - The region of the item's location.
 * @param {string} mainCategory - The main category of the item.
 * @param {string} subCategory1 - The first subcategory of the item.
 * @param {string} subCategory2 - The second subcategory of the item.
 * @param {string} condition - The condition of the item.
 * @returns {boolean} - Returns true if all validations pass.
 */
const validateItemDetails = async (city, region, mainCategory, subCategory1, subCategory2) => {
  if (!city || !region || !mainCategory) {
    return false
  }
  try {
    // Validate location (city and region). Throws an error if invalid.
    if (!(await validateLocation(city, region))) {
      return false;
    }
    /*
        // Validate the main category. Throws an error if invalid.
        if (!(await isCategory(mainCategory))) {
          return false;
        }
    
        // Validate the first subcategory in the context of the main category.
        if (!(await isCategory(mainCategory, subCategory1))) {
          return false;
        }*/

    // Validate the second subcategory in the context of the main and first subcategories.
    if (mainCategory && subCategory1 && subCategory2) {
      if (!(await isCategory(mainCategory, subCategory1, subCategory2))) {
        return false;
      }
    } else if (mainCategory && subCategory1) {
      if (!(await isCategory(mainCategory, subCategory1))) {
        return false;
      }
    } else {
      if (!(await isCategory(mainCategory))) {
        return false;
      }
    }

    // All validations passed.
    return true;
  } catch (error) {
    // Log the error for debugging purposes and return false to indicate validation failure.
    console.error("Error validating item details:", error);
    return false;
  }
};

/**
 * Validates if a given city and region exist as a valid location in the database.
 *
 * @param {string} city - The city to validate.
 * @param {string} region - The region to validate.
 * @returns {boolean} - Returns true if the location is valid, otherwise false.
 */
const validateLocation = async (city, region) => {
  try {
    // Query the Location collection for the specified region and city.
    const locationExists = await Location.exists({ name: region, cities: city });
    // Check if the region exists and the city is part of that region.
    if (locationExists) {
      return true; // Location is valid.
    } else {
      return false; // Invalid location.
    }
  } catch (error) {
    // Log the error for debugging purposes and return false for invalid location.
    console.error("Error validating location:", error);
    return false; // Error occurred, consider the location invalid.
  }
};

/**
 * Checks if the provided category and its subcategories exist in the database.
 *
 * @param {string} category - The main category to validate.
 * @param {string} [sub=null] - Optional first subcategory to validate.
 * @param {string} [sub2=null] - Optional second subcategory to validate.
 * @returns {boolean} - Returns true if the category and subcategories are valid, otherwise false.
 */
async function isCategory(category, sub = null, sub2 = null) {
  try {
    if (!category) {
      throw new Error("Category name is required"); // Error if the main category is not provided.
    }

    const query = { name: category }; // Base query for the main category.

    // Add subcategory to the query if provided.
    if (sub) {
      query['subcategories.name'] = sub;
    }

    // Add second subcategory to the query if provided.
    if (sub2) {
      query['subcategories.subcategories.name'] = sub2;
    }

    // Check if the category and subcategories exist in the database.
    const categoryExists = await Category.exists(query);

    return !!categoryExists; // Convert the result to a boolean value.
  } catch (error) {
    // Log the error for debugging purposes and return false for invalid category.
    console.error("Error validating category:", error.message);
    return false;
  }
}

/**
 * Checks if the provided item condition is valid.
 *
 * @param {string} condition - The condition of the item to validate.
 * @returns {boolean} - Returns true if the condition is valid, otherwise false.
 */
const conditions = ["new", "like new", "used", "worn", "broken", "-"];
function isCondition(condition) {
  if (conditions.includes(condition)) {
    return true; // Condition is valid.
  } else {
    return false; // Invalid condition.
  }
}

// Export the main validation function to be used in other parts of the application.
module.exports = {
  validateItemDetails,
};
