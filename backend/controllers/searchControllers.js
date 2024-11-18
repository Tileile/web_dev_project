const Search = require('../model/search');
const Item = require('../model/itemModel')

const getItemsByQuery = async (req, res) => {
  const { 
    query, 
    city, 
    region, 
    category, 
    subCategory1,
    subCategory2,
    sortOrder, // order descending  is "desc", default ascending
    sortBy,   //sorting by price = price, default sorted by time created
    limit
  } = req.query;

  const type = sortBy === "price" ? "price" : "createdAt";
  const order = sortOrder === 'desc' ? 1 : -1; // Default to ascending
  const lim = parseInt(limit) || 10; // Default limit to 10

  const items = await Item.find({
    $and:  [ region ? {region:region} :
      city ? {city:city}: {}, 
      category ? {category:category} :
      subCategory1 ? {subCategory1:subCategory1}:
      subCategory2 ? {subCategory2:subCategory2}: {},
      query ? 
    {$or: [
      { title: { $regex: query, $options: 'i' } }, // 'i' makes it case-insensitive
      { description: { $regex: query, $options: 'i' } }
    ]} : {}]
  }).sort({ [type]: order }).limit(lim);
  if (items)
    res.json(items)
  else
    res.status(404).json({ message: "No items found for query." })
}

module.exports = {
  getItemsByQuery
};