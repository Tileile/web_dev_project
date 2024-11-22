const connectDB = require("./config/db");
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/userRoutes');
const verifyToken = require('./middleware/verifyToken');
const itemRouter = require('./routes/itemRouter')
const searchRouter = require('./routes/searchRouter')
const categoryRouter = require('./routes/categoryRouter')

app.use(express.json());
app.use(cors());
app.use(cookieParser());

//connects to database
connectDB();


app.use('/user', userRoutes);
app.use('/items', itemRouter)
app.use('/search', searchRouter)
app.use('/categories', categoryRouter)


const port = process.env.PORT || 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
