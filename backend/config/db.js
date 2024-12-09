const mongoose = require("mongoose");
require('dotenv').config(); // add .env-file to root with PORT and MONGO_URI provided 
const config = require('../utils/config')

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};


module.exports = connectDB;
