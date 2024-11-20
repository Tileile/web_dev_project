## Function to get items from database
This function can be used to get items by query, category and location, sort by timestamp or price and limit amount of 
listings fetched. All options can be omitted, including query, to search by category and/or location for example. 
Given options are sanitized and validated so that invalid options are not used in query. 

Code can be further improved by adding more validations for categories and locations. Also indexing for certain fields should 
be set up, to improve query performance.
```js
// GET /search
// Get items by query, category and location, sort by timestamp or price
// and limit amount of listings fetched. All options can be omitted, 
// including query, to search by category and/or location for example
const getItemsByQuery = async (req, res) => {
  try {
    const {
      query,
      city,
      region,
      category,
      subCategory1,
      subCategory2,
      sortOrder = 'asc', // Default to ascending
      sortBy = 'createdAt', // Default sorting by creation date
      limit = 10,
      page = 1,
    } = req.query;
    const validSortFields = ['price', 'createdAt', 'views', 'rating'];
    const sanitizedSortBy = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sanitizedOrderBy = sortOrder === 'desc' ? -1 : 1;
    const sanitizedLimit =  Math.min(Math.max(1, parseInt(limit) > 0 ? parseInt(limit) : 10), 100);
    const sanitizedPage = Math.min(Math.max(1, parseInt(page) > 0 ? parseInt(page) : 1), 100);
    const filters = {};
    if (region) filters.region = region;
    if (city) filters.city = city;
    if (category) filters.category = category;
    if (subCategory1) filters.subCategory1 = subCategory1;
    if (subCategory2) filters.subCategory2 = subCategory2;

    if (query) {
      filters.$or = [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ];
    }
    const totalItems = await Item.countDocuments(filters);
    const items = await Item.find(filters)
      .sort({ [sanitizedSortBy]: sanitizedOrderBy })
      .skip((sanitizedPage - 1) * sanitizedLimit)
      .limit(sanitizedLimit);

    if (items.length > 0) {
      res.json({items, totalItems});
    } else {
      res.status(200).json({ message: "No items found for the given query." });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

```

### Overloaded functions to check if given category is valid
Categories are validated by checking if they exist in database or not. Could be improved by adding indexing, because categories in database are static. 
```js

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

```
