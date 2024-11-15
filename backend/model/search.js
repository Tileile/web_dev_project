const {isCategory} = require("./validatorFunctions")


//not working yet, only placeholder
function getAllByCategory(category){
    if (isCategory(category)){
      const items = itemArray.filter((item)=> item.category===category)
      return items
    }
    return false
  }

  const Search = {
    getAllByCategory,
  };

  module.exports = Search;
