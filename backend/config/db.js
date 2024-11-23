const mongoose = require("mongoose");
require('dotenv').config(); // add .env-file to root with PORT and MONGO_URI provided 

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI_VEETI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};


module.exports = connectDB;
