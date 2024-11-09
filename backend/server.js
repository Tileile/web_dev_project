const express = require('express')
const itemRouter = require('./routes/itemRouter')

const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use('/items', itemRouter)


const port = 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

/*
const mongoose = require('mongoose');

// Connect to MongoDB Atlas or local MongoDB instance
mongoose.connect('mongodb://localhost:27017/mydb')
await (() => {
  console.log("Connected to MongoDB");
})
.catch((error) => {
  console.error("Error connecting to MongoDB", error);
});
*/