const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// 👇 PUT IT RIGHT HERE
mongoose.connect("mongodb://127.0.0.1:27017/studyzone")
  .then(() => console.log("Connected to MongoDB (Compass)"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});