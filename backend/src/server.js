const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const connectDB = require("./config/database");
const equipmentRoutes = require("./routes/equipmentRoutes");

const app = express();

app.use(cors());
app.use(helmet());

// This must come BEFORE the routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/equipment", equipmentRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Smart Campus Resource Management API is running"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();