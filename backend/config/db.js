const mongoose = require("mongoose");

async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;
  const dbName = process.env.DB_NAME || "CampusLostFoundDB";

  if (!mongoURI) {
    throw new Error("MONGODB_URI is missing. Add it to your .env file.");
  }

  await mongoose.connect(mongoURI, { dbName });
  console.log(`MongoDB connected successfully to database: ${mongoose.connection.name}`);
}

module.exports = connectDB;
