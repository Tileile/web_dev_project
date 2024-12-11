## Self-Assessment

### ItemService.js

The code provides a service layer (ItemService) for managing items in project. It includes functionality to 
create, update, delete, and retrieve items. The service also supports fetching items by user ID, searching 
items with filters, retrieving all items, and getting an item by its ID with view count incrementation. 

The createItem function validates metadata and user input, saves the item to the database, and handles errors, 
including cleaning up uploaded images if the operation fails. 

The updateItem function checks item ownership, updates metadata and images, and deletes old images upon success. 

The deleteItem function validates ownership, deletes the item, and removes associated images. 

The getItemsByUserId function retrieves all items associated with a specific user ID, ensuring the ID format is valid. 
If no items are found or an error occurs during the fetch, appropriate errors are thrown.

The searchItems function allows searching for items based on query parameters such as text, city, region, categories, 
and sorting options. It sanitizes inputs, builds filters for the query, calculates pagination, and returns matching items 
along with their total count. Errors during the query are handled gracefully.

The getAllItems function fetches all items from the database, sorting them by their creation date in descending order. 
If no items exist, it throws an error indicating no data is available.

The getItemById function retrieves an item by its unique ID, ensuring the ID format is valid. It increments 
the view count of the item each time it's accessed. If the item is not found or an error occurs, it throws 
an appropriate error.

A utility function (deleteImages) ensures file cleanup for failed operations. 

Robust error handling is used throughout the code.
```js
const Item = require('../model/itemModel');
//const { validateLocation } = require('../utils/location')
//const { isCategory } = require('../utils/category')
const { validateItemDetails } = require('../utils/validatorFunctions')
const mongoose = require('mongoose')
const path = require('path')
const fs = require('fs')
const { CustomError, throwError } = require('../utils/customError')

const ItemService = {

    createItem: async (user, metadata, imagePaths) => {
        try {
            const { city, region, mainCategory, subCategory1, subCategory2} = metadata;
            if (!user) {
                throwError("No user payload", 403, "USER_PAYLOAD_MISSING");
            }
            const isValidated  = await validateItemDetails(city, region, mainCategory, subCategory1, subCategory2)
            if (!isValidated) {
                throwError("Invalid item details. Please check the provided information.", 400, "INVALID_ITEM_DETAILS");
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

            const { city, region, mainCategory, subCategory1, subCategory2} = metadata;
            
            if (!user) {
                throwError("No user payload", 403, "USER_PAYLOAD_MISSING");
            }
            const isValidated  = await validateItemDetails(city, region, mainCategory, subCategory1, subCategory2)
            if (!isValidated) {
                throwError("Invalid item details. Please check the provided information.", 400, "INVALID_ITEM_DETAILS");
            }
            // Fetch the item
            const item = await Item.findById(itemId);
            if (!item) {
                throwError("Item not found. Ensure the item ID is correct.", 404, "ITEM_NOT_FOUND");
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
            throwError("Item not found. Ensure the item ID is correct.", 404, "ITEM_NOT_FOUND");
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
                throwError("No items found.", 400, "ITEMS_NOT_FOUND")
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
                throwError("Failed to get the item. Try again later.", 404, "ITEM_NOT_FOUND");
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


```


### Strengths

  Comprehensive Functionality:
        The ItemService object provides a wide range of functionalities (createItem, updateItem, deleteItem, searchItems, etc.), covering all key CRUD operations and advanced features like search and pagination.

  Error Handling:
        Custom error handling with CustomError ensures clear error propagation.
        Specific error messages and codes (INVALID_ITEM_ID, ITEM_NOT_FOUND, etc.) improve debugging and client response clarity.

  Validation:
        Input validation (e.g., for ObjectId and metadata fields) reduces the risk of invalid or malformed data affecting the database.

  Security:
        Ownership checks prevent unauthorized access to items during updates and deletions.
        Validation of user payload ensures that actions are only performed by authenticated users.

  Scalable Query Handling:
        The searchItems function supports filtering, sorting, and pagination, making it adaptable to various user requirements.

  Clean Separation of Concerns:
        Business logic resides in ItemService, while utilities like deleteImages, validators, and custom error handling are modular and reusable.

### Weaknesses and Opportunities for Improvement

  Code Redundancy:
        Repeated validation logic for ObjectId, user payload, and metadata could be abstracted into reusable utility functions.

  Example: Validation of itemId or userId occurs in multiple places. Consolidating this logic would reduce repetition.

  Error Management:
        While CustomError provides a good structure, the error handling in some functions has redundant checks. For example:
```js
  if (err instanceof CustomError) {
        throw err;
    } else {
        throwError(...);
    }
```
  This can be replaced by central error handling middleware if part of an Express-based app.

Asynchronous Error Handling:

  The deleteImages function uses a callback-based fs.unlink, which can be modernized with fs.promises.unlink for better error handling and code consistency with async/await.

### Performance Concerns in Bulk Deletion:

  The deleteItemsByUserId function calls ItemService.deleteItem for each item, leading to sequential execution. It could be optimized using Promise.all for parallel execution:

  await Promise.all(items.map(item => ItemService.deleteItem(item._id, user)));

  Validation of Images:
        No checks ensure the validity or security of imagePaths. It would be good to validate these paths to avoid potential security issues (e.g., accessing restricted files).

  Edge Cases:
      The getAllItems function returns a 200 status code with an error message (ITEMS_NOT_FOUND) when no items exist. Instead, it should return an empty array with a 200 status code or use a 404 error.

  Logging:
      While errors are logged, these logs are basic. Integrating structured logging libraries like Winston or Pino would make logs more informative and maintainable.

  Pagination Limits:
        The searchItems function enforces a maximum limit of 100. This could be made configurable to allow flexibility without hardcoding.

  Unit Testing:
        There is no mention of unit tests for these functions. Testing edge cases and integrations, especially for CRUD operations and error handling, is critical for robustness.

  Code Formatting and Comments:
        Some functions lack inline comments explaining complex logic (e.g., searchItems filters). Adding such comments improves maintainability for future developers.

### Recommendations

  Refactor Common Logic: Consolidate repeated patterns into helper functions, especially validation and ownership checks.

  Modernize Code: Use fs.promises and ensure all asynchronous code is consistently handled with async/await.

  Optimize Performance: Improve the bulk deletion process and consider database-side operations (e.g., batch deletions).

  Strengthen Security: Validate inputs more thoroughly, especially for file paths and query parameters.

  Testing: Add comprehensive unit and integration tests using tools like Jest or Mocha.

  Documentation: Include JSDoc comments for all functions to standardize understanding of parameters, return values, and potential exceptions.

### Suggested Improvements for deleteImages
```js
const deleteImages = async (imagePaths) => {
    const unlinkPromises = imagePaths.map(imagePath =>
        fs.promises.unlink(path.resolve(imagePath)).catch(err => {
            console.error(`Error deleting image: ${imagePath}`, err);
        })
    );
    await Promise.all(unlinkPromises);
};
```
This code provides a solid foundation, but with these refinements, it can become more maintainable, efficient, and secure for production use.
