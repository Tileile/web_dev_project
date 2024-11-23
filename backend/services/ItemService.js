const Item = require('../model/itemModel');
const { validateLocation } = require('../model/location')
const { isCategory } = require('../model/category')
const path = require('path')
const fs = require('fs')

const ItemService = {

    createItem: async (user, metadata, imagePaths) => {
      const { city, region, mainCategory, subCategory1, subCategory2 } = metadata;
  
      // Validate location and categories
      const isValidLocation = await validateLocation(city, region);
      const isValidMainCategory = await isCategory(mainCategory);
      const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);
      const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);
  
      if (!isValidLocation || !isValidMainCategory || !isValidSubCategory1 || !isValidSubCategory2) {
        throw new Error("Invalid location or category");
      }
  
      // Create the item
      return await Item.create({
        ...metadata,
        seller_id: user.user_id,
        seller_name: user.username,
        images: imagePaths,
      });
    },

    updateItem: async (itemId, user, metadata, imagePaths) => {
        const MAX_IMAGES = 5;
    
        // Fetch the item
        const item = await Item.findById(itemId);
        if (!item) {
          throw new Error("Item not found");
        }
    
        // Verify ownership
        if (item.seller_name !== user.username) {
          throw new Error("No access to this item");
        }
    
        // Limit the number of images
        const newImages = imagePaths.slice(0, MAX_IMAGES);
    
        // Optional: Delete old images
        deleteImages(item.images);
    
        // Update the item
        return await Item.findOneAndUpdate(
          { _id: itemId },
          {
            ...metadata,
            images: newImages,
          },
          { new: true }
        );
      },

      deleteItem: async (itemId, user) => {
        const item = await Item.findById(itemId);
    
        if (!item) {
          const error = new Error("Item not found");
          error.statusCode = 404;
          throw error;
        }
    
        // Validate ownership
        if (item.seller_name !== user.username) {
          const error = new Error("No access");
          error.statusCode = 403;
          throw error;
        }
    
        // Delete associated images
        if (item.images && item.images.length > 0) {
          deleteImages(item.images);
        }
    
        // Delete the item from the database
        await Item.findOneAndDelete({ _id: itemId });
      },
    
      getItemsByUserId: async (userId) => {
        return await Item.find({ seller_id: userId });
      },

  };

  
const deleteImages = (imagePaths) => {
    imagePaths.forEach(imagePath => {
      fs.unlink(path.resolve(imagePath), err => {
        if (err) console.error(`Error deleting image: ${imagePath}`, err);
      });
    });
  };
  
  module.exports = ItemService;
  