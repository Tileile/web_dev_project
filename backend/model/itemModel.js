const mongoose = require('mongoose');
const { Schema } = mongoose;


// Define the ItemData schema
const itemDataSchema = new Schema({
    seller_id: { type: String, required: true },
    seller_name: { type: String, required: true },
    title: { type: String, required: true, text: true },
    description: { type: String, required: true, text: true },
    price: { type: Number, required: true },
    condition: { type: String, required: true },
    region: { type: String, required: true },
    city: { type: String, required: true },
    mainCategory: { type: String, required: true },
    subCategory1: { type: String },
    subCategory2: { type: String },
    images: {
        type: [String], // Array of image URLs or paths
        validate: {
            validator: (arr) => arr.length <= 5, // Max 5 images
            message: "You can only add up to 5 images.",
        }
    },
    views: { type: Number, default: 0 },
    tags: { type: [String], default: [] }     // Array of tags
}, { timestamps: true });

itemDataSchema.index({ title: 'text'});
itemDataSchema.index({ description: 'text' }); // Full-text search
itemDataSchema.index({ seller_id: 1 });                      // Seller filtering
itemDataSchema.index({ price: 1 });                          // Price filtering
itemDataSchema.index({ city: 1, mainCategory: 1 });          // Combined city and main category filtering
itemDataSchema.index({ region: 1, mainCategory: 1 });        // Combined region and main category filtering
itemDataSchema.index({ city: 1, subCategory1: 1 });          // City and subCategory1 filtering
itemDataSchema.index({ region: 1, subCategory1: 1 });        // Region and subCategory1 filtering
itemDataSchema.index({ city: 1, subCategory2: 1 });          // City and subCategory2 filtering
itemDataSchema.index({ region: 1, subCategory2: 1 });        // Region and subCategory2 filtering
// Create the Mongoose model
const Item = mongoose.model('Item', itemDataSchema);

module.exports = Item;
