const Category = require('../model/categoryModel'); // Import your Category model

// GET  /categories
async function getCategories(){
    return await Category.find({}).sort({ createdAt: -1 });
}

async function isCategory(category, sub = null, sub2 = null) {
    try {
      if (!category) {
        throw new Error("Category name is required");
      }
        const query = { name: category };
  
      if (sub) {
        query['subcategories.name'] = sub;
      }
      if (sub2) {
        query['subcategories.subcategories.name'] = sub2;
      }
  
      // Check if the category exists
      const categoryExists = await Category.exists(query);
  
      return !!categoryExists; // Return true if it exists, otherwise false
    } catch (error) {
      console.error("Error validating category:", error.message);
      return false; // 
    }
  }

module.exports = { 
    isCategory,
    getCategories
  };