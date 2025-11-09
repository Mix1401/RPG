const express = require("express");
const app = express();
const path = require("path");

// Add middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "project")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "project", "main.html"));
});


app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

