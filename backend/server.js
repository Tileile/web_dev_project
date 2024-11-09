const express = require('express');
const app = express();
const fs = require('fs');
const cors = require('cors');

const { addUser, hashPassword, comparePassword } = require('./userlib.js');

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("API Running!"))

const port = 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


// Account registration
app.post('/register', async (req, res) => {
  const { username, password, email, fullName } = req.body;
  const hashedPassword = await hashPassword(password);
  const result = addUser(username, hashedPassword, email, fullName);

  if (result.success) {
    res.status(201).send(result.message);
  } else {
    res.status(400).send(result.message);
  }
});

// Account login
app.post('/login', async (req, res) => {
  const {username, password} = req.body;
  const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
  const user = users.find(user => user.username === username);

  // Checking if user exists
  if (!user) {
    res.status(400).send('user not found');
    return;
  }

  // Password checking
  const passwordMatch = await comparePassword(password, user.password);
  if (passwordMatch) {
    res.status(200).send('login successful');
  } else {
    res.status(400).send('password or username incorrect');
  }
});
