require("dotenv").config();
const express = require("express");
const connectDB = require("./app/config/db");

const app = express();

// DB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/api/products", require("./app/routes/product.route"));

// Server
const PORT = process.env.PORT || 4890;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
