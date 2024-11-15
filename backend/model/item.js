const {isCategory, isCondition, isSubCategory1, isSubCategory2} = require('./validatorFunctions')
let itemArray = [];

let nextId = 1;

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
   // ...sellerData,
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


const Item = {
  getAll,
  addOne,
  findById,
  updateOneById,
  deleteOneById,
};

module.exports = Item;
