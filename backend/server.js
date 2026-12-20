require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const heritageRoutes = require("./routes/heritageRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/heritage-sites", heritageRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
  });
}

module.exports = app;

if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5001;

  connectDB().then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
}