const mongoose = require('mongoose');
const { Schema } = mongoose;

/* data model
_id, createdAt and updatedAt will be created by database and will be sent back when getted
{
    "seller_name": "pekka",
    "seller_id": "m2fp3m32m",
    "title": "Brand New Mountain Bike",
    "description": "A high-quality mountain bike suitable for all terrains. 27.5-inch wheels, front suspension, and a lightweight aluminum frame.",
    "price": 450.00,
    "city": "Espoo",
    "region": "Uusimaa",
    "condition": "new",
    "mainCategory":"Sporting Goods",
    "subCategory1": "Athletics",
    "subCategory2": "American Football",
    "images": [
        "no.img"
    ],
    "tags": [
        "mountain bike",
        "cycling",
        "sports"
    ]
}
*/
// Define the ItemData schema
const itemDataSchema = new Schema({
    seller_id: { type: String, required: true },
    seller_name: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    condition: { type: String, required: true },
    region: { type: String, required: true },
    city: { type: String, required: true },
    mainCategory: { type: String, required: true },
    subCategory1: { type: String, required: true },
    subCategory2: { type: String, required: true },
    images: {
        type: [String], // Array of image URLs or paths
        validate: {
            validator: (arr) => arr.length <= 5, // Max 5 images
            message: "You can only add up to 5 images.",
        }
    },
    tags: { type: [String], default: [] }     // Array of tags
}, { timestamps: true });

// Create the Mongoose model
const Item = mongoose.model('Item', itemDataSchema);
//categories: { type: Schema.Types, ref:"Category", required: true },

module.exports = Item;
