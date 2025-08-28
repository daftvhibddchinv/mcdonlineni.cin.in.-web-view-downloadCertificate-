const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const urlRoutes = require("./routes/urlRoutes");
app.use("/", urlRoutes);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("✅ MongoDB Connected");
  app.listen(process.env.PORT || 3000, () =>
    console.log(`🚀 Server running on port ${process.env.PORT || 3000}`)
  );
}).catch(err => console.log("❌ Error:", err));
