const fs = require('fs')
let itemArray = [];

let nextId = 1;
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

/* data model for items in array
{
    "id": 0
    "itemData": {
        "title": "",
        "description": "",
        "price": 0,
        "category": "",
        "subCategory1": "",
        "subCategory2": "",
        "condition": "",
        "images": [],
        "tags": [],
    },
    "seller": {
            "name": "",
            "user_id": "",
            "contact_info": {
                "email": "",
                "phone": ""
            },
            "location": {
                "city": "",
                "region": ""
            }
        },        
    "created_at": "",
    "updated_at": "",
}
*/
/*
//this is sent when item is created
const itemData = 
{
  "title": "Mountain Bike",
  "description": "A high-quality mountain bike suitable for all terrains. 27.5-inch wheels, front suspension, and a lightweight aluminum frame.",
  "price": 450.00,
  "category": "Sporting Goods",
  "subCategory1": "-",
  "subCategory2": "-",
  "condition": "new",
  "images": [

  ],
  "tags": [
      "mountain bike",
      "cycling",
      "sports"
  ]
}*/

//this is added to item that is being created, location and name needs to be added
//to item listing.
const sellerData = {
  "seller": {
    "name": "Mock",
    "user_id": "Mock id",
    "contact_info": {
      "email": "mock@email.com",
      "phone": "123456789"
    },
    "location": {
      "city": "Helsinki",
      "region": "Uusimaa"
    }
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

/*test functions
console.log(isCondition('new'))
console.log(isCategory("Animals & Pet Supplies"))
console.log(isSubCategory1("Animals & Pet Supplies", 'Live Animals'));
console.log(isSubCategory2("Animals & Pet Supplies", 'Pet Supplies', 'Pet Sunscreen'))
*/
function getAll() {
  return itemArray;
}

function addOne(itemData) {
  // Check if any parameter is empty or undefined
  const {
    title,
    description,
    price,
    category,
    subCategory1,
    subCategory2,
    condition,
    images,
    tags,
  } = itemData;

  if (
    !title ||
    !description ||
    !(price > 0) ||
    !isCategory(category) ||
    !isSubCategory1(category, subCategory1) ||
    !isSubCategory2(category, subCategory1, subCategory2) ||
    !isCondition(condition) ||
    !images ||
    !tags
  )
    return false;

  const now = new Date();
  console.log(itemData)
  const newItem = {
    id: nextId++,
    ...itemData,
    ...sellerData,
    created_at: now,
    updated_at: now,
  };

  itemArray.push(newItem);
  return newItem;
}

function findById(id) {
  const numericId = Number(id);
  const item = itemArray.find((item) => item.id === numericId);
  return item || false;
}

function updateOneById(id, updatedData) {
  const item = findById(id);

  if (item) {
    const now = new Date();
    updatedData.updated_at = now;
    Object.assign(item, updatedData); // Update properties using Object.assign
    return item;
  }
  return false;
}

function deleteOneById(id) {
  const item = findById(id);
  if (item) {
    const initialLength = itemArray.length;
    itemArray = itemArray.filter((item) => item.id !== Number(id));
    return itemArray.length < initialLength; // Indicate successful deletion if the length has decreased
  }
  return false; // Return false if the item was not found
}

function getAllByCategory(category){
  if (isCategory(category)){
    const items = itemArray.filter((item)=> item.category===category)
    return items
  }
  return false
}

const Item = {
  getAll,
  addOne,
  findById,
  updateOneById,
  deleteOneById,
  getAllByCategory,
};

module.exports = Item;
