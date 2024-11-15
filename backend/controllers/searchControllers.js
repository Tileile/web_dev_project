const Search = require('../model/search');

const getItemsByCategory = (req, res) => {
    const category = req.params.category;
    const items = Search.getAllByCategory(category)
    if (items)
        res.json(items)
    else
        res.status(404).json({message:"No items in category."})
  }

  module.exports = {

    getItemsByCategory
  };