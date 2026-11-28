const mongoose = require("mongoose");

async function connectDB() {
  const databaseUrl = process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/campus_lost_found";

  await mongoose.connect(databaseUrl);
  console.log("MongoDB connected");
}

module.exports = connectDB;
