require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const itemRouter = require('./routes/itemRouter');
const verifyToken = require('./middleware/verifyToken');

app.use(express.json());
app.use(cors());


// replace <username> and <passwd> with your username and password
mongoose.connect('mongodb+srv://<username>:<passw>@swapspace.fqea1.mongodb.net/swapspace?retryWrites=true&w=majority', {
})
.then(() => {
  console.log("Connected to the database");
})
.catch((error) => {
  console.error("Error connecting to the database: ", error);
});

app.use('/items', itemRouter)

app.use('/user', userRoutes);


const port = 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
