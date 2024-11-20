## Generally
Backend needs to implement middleware for logging requests and printing them to console.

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

### Function to check if given categories are valid
Given categories are validated by checking if category exist in database or not. Could be improved by adding indexing, because categories in database are static. Better error handling and error messages should be implemented.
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
### Function to validate location data

Given location is validated by checking if location exist in database or not. Could be improved by adding indexing, because locations in database are static. Better error handling and error messages should be implemented.
```js
const validateLocationData = async (city, region) => {
    console.log(region, city)
  try {
    // Query the Region collection for the specified region
    const regionExists = await Region.exists({name:region, cities:city});
    //
    console.log("exists", regionExists)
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
```

## Function to add items to database
User authentication needs to be implemented and validation booleans should be handled and checked, and error handling and messages added for each validation. On development still, that is why validations are not yet handled properly.

```js
// POST /items
const createItem = async (req, res) => {
  try {
    const {city, region, mainCategory, subCategory1, subCategory2} = req.body;
    //needs also category validation and condition validation, and user authentication
    const isValidLocation = await validateLocationData(city, region);
    const isValidMainCategory = await isCategory(mainCategory); //validateMainCategory(mainCategory)
    const isValidSubCategory1 = await isCategory(mainCategory, subCategory1);//validateSubCategory1(mainCategory, subCategory1);
    const isValidSubCategory2 = await isCategory(mainCategory, subCategory1, subCategory2);//validateSubCategory2(mainCategory, subCategory1, subCategory2)
    console.log("isSub2:", isValidSubCategory2)
    console.log(isValidMainCategory)
    if (isValidLocation) {
      console.log("Location is valid!");
      const newItem = await Item.create({ ...req.body });
      res.status(201).json(newItem);
    } else {
      console.log("Invalid location data!");
      res.status(400).json({ message: "Location is not valid"});
    }

  } catch (error) {
    res.status(400).json({ message: "Failed to create item", error: error.message });
  }
};

```
