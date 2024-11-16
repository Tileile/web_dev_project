const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the ItemData schema
const itemDataSchema = new Schema({
    seller_id: { type: String, required: true },
    seller_name: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    condition: { type: String, required: true },
    region: { type: String, required: true },
    city: { type:String, required: true },
    mainCategory:{ type:String, required: true},
    subCategory1:{ type:String, required: true},

    images: { type: [String], default: [] },  // Array of image URLs
    tags: { type: [String], default: [] }     // Array of tags
});

// Create the Mongoose model
const Item = mongoose.model('Item', itemDataSchema);
//categories: { type: Schema.Types, ref:"Category", required: true },
/*
    subCategory2:{ type:String, required: true},*/
module.exports = Item;
