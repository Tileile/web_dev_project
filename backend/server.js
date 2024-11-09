const express = require('express');
const app = express();
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("API Running!"))

const port = 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.use('/user', userRoutes);



