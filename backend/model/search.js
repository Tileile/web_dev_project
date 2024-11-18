const {isCategory} = require("./category")

//not working yet, only placeholder
function getAllByCategory(category){
    if (isCategory(category)){
      const items = Item.find({})
      return items
    }
    return false
  }



  const Search = {
    getAllByCategory,
  };

  module.exports = Search;
