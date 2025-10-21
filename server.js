require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mydb";

let authRoutes;
try {
  authRoutes = require("./routes/auth");
  console.log("Auth routes loaded successfully");
} catch (err) {
  console.error("❌ Failed to load auth routes:", err.message);
}

let detailsRoutes;
try {
  detailsRoutes = require("./routes/details"); // optional
  console.log("Details routes loaded successfully");
} catch (err) {
  console.warn("⚠️ Details routes not found (optional):", err.message);
}

if (authRoutes) app.use("/api/auth", authRoutes);
if (detailsRoutes) app.use("/api/details", detailsRoutes);

app.get("/", (req, res) => {
  res.send("🚀 API is running fine...");
});

app.get("/api/test", (req, res) => {
  res.send("✅ Main server route working!");
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, "0.0.0.0", () =>
      console.log(`🚀 Server running at http://0.0.0.0:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
