
const connectDB = require("./config/db");
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const itemRouter = require('./routes/itemRouter')
const searchRouter = require('./routes/searchRouter')



const itemRouter = require('./routes/itemRouter')



app.use(express.json());
app.use(cors());

//connects to database
connectDB();


app.use('/user', userRoutes);
app.use('/items', itemRouter)
app.use('/search', searchRouter)



const port = process.env.PORT || 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
