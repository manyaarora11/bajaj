const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

// Import Routes
const bfhlRoutes = require("./routes/bfhlRoutes");

// Use Routes
app.use("/bfhl", bfhlRoutes);

module.exports = app;
