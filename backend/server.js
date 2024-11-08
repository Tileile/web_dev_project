const express = require(".. /frontend/node_modules/express");


app.get("/", (req, res) => res.send("API Running!"))

const port = 4000;
// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});