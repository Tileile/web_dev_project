const Item = require('../model/itemModel');
const { validateLocation } = require('../utils/location')
const { isCategory } = require('../utils/category')
const mongoose = require('mongoose')
const path = require('path')
const fs = require('fs')
const { CustomError, throwError } = require('../utils/customError')

const ItemService = {

    createItem: async (user, metadata, imagePaths) => {
        try {
            const { city, region, mainCategory, subCategory1, subCategory2 } = metadata;
            if (!user) {
                throwError("No user payload", 403, "USER_PAYLOAD_MISSING");
            }
            // Validate location and categories. Separate validations to function and move it to /utils; duplicate code in updateItem 
            const isValidLocation = await validateLocation(city, region);
            const isValidMainCategory = await isCategory(mainCategory);
            const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);
            const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);

            // If any validation fails, throw a CustomError.
            if (!isValidLocation) {
                throwError("Invalid location. Please provide a valid city and region.", 400, "INVALID_LOCATION");
            }
            if (!isValidMainCategory) {
                throwError("Invalid main category provided. Please select a valid category.", 400, "INVALID_MAIN_CATEGORY");
            }
            if (!isValidSubCategory1) {
                throwError("Invalid first subcategory. Please choose a valid subcategory.", 400, "INVALID_SUBCATEGORY_1");
            }
            if (!isValidSubCategory2) {
                throwError("Invalid second subcategory. Please choose a valid subcategory.", 400, "INVALID_SUBCATEGORY_2");
            }
            const newItem = await Item.create({
                ...metadata,
                seller_id: user.user_id,
                seller_name: user.username,
                images: imagePaths,
            });
            if (!newItem) {
                throwError("Failed to create the item. Try again later.", 500, "ITEM_CREATION_FAILED");
            }
            return newItem; // Successfully created item
        } catch (err) {
            deleteImages(imagePaths) //Delete images if creating item listing fails
            if (err instanceof CustomError) {
                throw err;
            } else {
                // If there's any error during item creation, throw a CustomError
                console.error("Error during item creation:", err);
                throwError("Failed to create the item. An error occurred while saving the data.", 500, "ITEM_CREATION_FAILED");
            }
        }
    },

    updateItem: async (itemId, user, metadata, imagePaths) => {
        try {

            const MAX_IMAGES = 5;

            // Validate item ID format
            if (!mongoose.Types.ObjectId.isValid(itemId)) {
                throwError("Invalid item ID format. Please provide a valid ID.", 400, "INVALID_ITEM_ID");
            }

            const { city, region, mainCategory, subCategory1, subCategory2 } = metadata;
            if (!user) {
                throwError("No user payload", 403, "USER_PAYLOAD_MISSING");
            }
            // Validate location and categories.  Separate these validations to function and move it to /utils; duplicate code in createItem
            const isValidLocation = await validateLocation(city, region);
            const isValidMainCategory = await isCategory(mainCategory);
            const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);
            const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);

            // If any validation fails, throw a CustomError
            if (!isValidLocation) {
                throwError("Invalid location. Please provide a valid city and region.", 400, "INVALID_LOCATION");
            }
            if (!isValidMainCategory) {
                throwError("Invalid main category provided. Please select a valid category.", 400, "INVALID_MAIN_CATEGORY");
            }
            if (!isValidSubCategory1) {
                throwError("Invalid first subcategory. Please choose a valid subcategory.", 400, "INVALID_SUBCATEGORY_1");
            }
            if (!isValidSubCategory2) {
                throwError("Invalid second subcategory. Please choose a valid subcategory.", 400, "INVALID_SUBCATEGORY_2");
            }
            // Fetch the item
            const item = await Item.findById(itemId);
            if (!item) {
                throwError("Item not found. Ensure the item ID is correct.", 200, "ITEM_NOT_FOUND");
            }

            // Verify ownership
            if (item.seller_name !== user.username) {
                throwError("You do not have access to update this item.", 403, "ACCESS_DENIED");
            }


            // Update the item
            const updatedItem = await Item.findOneAndUpdate(
                { _id: itemId },
                {
                    ...metadata,
                    images: imagePaths,
                },
                { new: true } // Return the updated document
            );

            if (!updatedItem) {
                throwError("Failed to update the item. Try again later.", 500, "ITEM_UPDATE_FAILED");
            }
            // Delete old images
            deleteImages(item.images);

            return updatedItem; // Return the updated item
        } catch (err) {
            deleteImages(imagePaths)
            if (err instanceof CustomError) {
                throw err;
            } else {
                console.error("Error updating item: ", err)
                throwError("An unexpected error occurred while updating the item.", 500, "ITEM_UPDATE_ERROR");
            }
        }
    },

    deleteItem: async (itemId, user) => {
        // Validate item ID format
        if (!mongoose.Types.ObjectId.isValid(itemId)) {
            throwError("Invalid item ID format. Please provide a valid ID.", 400, "INVALID_ITEM_ID");
        }

        // Fetch the item
        const item = await Item.findById(itemId);
        if (!item) {
            throwError("Item not found. Ensure the item ID is correct.", 200, "ITEM_NOT_FOUND");
        }

        // Validate ownership
        if (item.seller_name !== user.username) {
            throwError("You do not have access to delete this item.", 403, "ACCESS_DENIED");
        }

        // Delete the item from the database
        try {
            await Item.findOneAndDelete({ _id: itemId });

            // Delete associated images
            if (item.images && item.images.length > 0) {
                deleteImages(item.images);
            }

        } catch (err) {
            if (err instanceof CustomError) {
                throw err;
            } else {
                console.error("Error during item deletion:", err);
                throwError("Failed to delete the item. Try again later.", 500, "ITEM_DELETION_FAILED");
            }
        }
    },

    getItemsByUserId: async (userId) => {
        // Validate user ID format
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            throwError("Invalid user ID format. Please provide a valid ID.", 400, "INVALID_USER_ID");
        }
        // Fetch items associated with the user
        try {
            const items = await Item.find({ seller_id: userId });
            if (!items) {
                throwError("No items found.", 200, "ITEMS_NOT_FOUND")
            }
            return items;
        } catch (err) {
            if (err instanceof CustomError) {
                throw err;
            } else {
                console.error("Error during item find:", err);
                throwError("Failed to fetch items. Please try again later.", 500, "ITEM_FETCH_ERROR");
            }
        }
    },
    deleteItemsByUserId: async (user) => {
        // Validate user ID format
        if (!mongoose.Types.ObjectId.isValid(user.user_id)) {
            throwError("Invalid user ID format. Please provide a valid ID.", 400, "INVALID_USER_ID");
        }
        // Fetch items associated with the user
        try {
            const items = await Item.find({ seller_id: user.user_id });
            if (!items) {
                throwError("Item deletion failed.", 400, "ITEM_DELETE_FAILED")
            }
            items.forEach((item) => {
                ItemService.deleteItem(item._id, user)
            })
        } catch (err) {
            if (err instanceof CustomError) {
                throw err;
            } else {
                console.error("Error during item deletion:", err);
                throwError("Failed to delete items. Please try again later.", 500, "ITEM_FETCH_ERROR");
            }
        }
    },

    searchItems: async (queryParams) => {
        const validSortFields = ['price', 'createdAt', 'views', "title"];

        const {
            query,
            city,
            region,
            category,
            subCategory1,
            subCategory2,
            sortOrder = 'desc',
            sortBy = 'createdAt',
            limit = 10,
            page = 1,
        } = queryParams;

        try {
            // Sanitize inputs
            const sanitizedSortBy = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
            const sanitizedOrderBy = sortOrder === 'desc' ? -1 : 1;
            const sanitizedLimit = Math.min(Math.max(1, parseInt(limit) || 10), 100);
            const sanitizedPage = Math.min(Math.max(1, parseInt(page) || 1), 100);

            // Build filters
            const filters = {};
            (city) ? filters.city = city : (region) ? filters.region = region : {};
            (subCategory2) ? filters.subCategory2 = subCategory2 : {};
            (subCategory1) ? filters.subCategory1 = subCategory1 : {};
            (category) ? filters.mainCategory = category : {};
            //if (subCategory1) filters.subCategory1 = subCategory1;
            //if (subCategory2) filters.subCategory2 = subCategory2;

            if (query) {
                filters.$or = [
                    { title: { $regex: query, $options: 'i' } },
                    { description: { $regex: query, $options: 'i' } },
                ];
            }

            // Perform database queries
            const totalItems = await Item.countDocuments(filters);

            const items = await Item.find(filters)
                .sort({ [sanitizedSortBy]: sanitizedOrderBy })
                .skip((sanitizedPage - 1) * sanitizedLimit)
                .limit(sanitizedLimit);

            return { items, totalItems };
        } catch (err) {
            console.error("Error during query:", err);

            throwError(
                "Failed to perform the search. Please try again later.",
                500,
                "SEARCH_ERROR"
            );
        }
    },
    getAllItems: async () => {
        const items = await Item.find({}).sort({ createdAt: -1 });

        if (items.length === 0) {
            throwError("No items available in the database.", 200, "ITEMS_NOT_FOUND");
        }

        return items;
    },

    getItemById: async (itemId) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(itemId)) {
                throwError("Invalid item ID", 400, "INVALID_OBJECT_ID")
            }

            // Update the item
            const item = await Item.findOneAndUpdate(
                { _id: itemId },
                { $inc: { views: 1 } },
                { new: true } // Return the updated document
            );

            if (!item) {
                throwError("Failed to get the item. Try again later.", 200, "ITEM_NOT_FOUND");
            }
            return item;
        } catch (err) {
            // Check if the error is an instance of CustomError
            if (err instanceof CustomError) {
                throw err;  // Rethrow the CustomError 
            } else {
                console.error("Error during item retrieval:", err);
                // Otherwise, wrap the standard error into a CustomError
                throwError("Error retrieving item", 500, "ITEM_FETCH_ERROR");
            }
        }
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
