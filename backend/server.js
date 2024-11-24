const connectDB = require("./config/db");
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/userRoutes');
const {authenticate, checkRefreshToken} = require('./middleware/verifyToken');
const itemRouter = require('./routes/itemRouter')
const searchRouter = require('./routes/searchRouter')
const categoryRouter = require('./routes/categoryRouter')
const profileRoutes = require('./routes/profileRoutes')
const locationRoutes = require('./routes/locationRoutes')
const path = require('path')

app.use(express.json());
app.use(cors());
app.use(cookieParser());

//connects to database
connectDB();


app.use('/user', userRoutes);
app.use('/api/item', itemRouter)
app.use('/api/search', searchRouter)
app.use('/api/profile', profileRoutes)
app.use('/api/categories', categoryRouter)
app.use('/api/locations', locationRoutes)

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
//frontend
//app.use('/api/token/auth', authenticate)
//app.use('/api/token/auth/refresh', checkRefreshToken)
const port = process.env.PORT || 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
