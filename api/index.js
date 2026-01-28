const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("../config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/notes", require("../routes/notes"));

app.get("/", (req, res) => {
  res.send("Simple Notes API Running");
});

// IMPORTANT: no app.listen()
module.exports = app;
