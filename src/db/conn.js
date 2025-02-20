const mongoose = require("mongoose");

const connectToDatabase = async () => {
  const DB =
    process.env.NODE_ENV === "production"
      ? process.env.DATABASE_URL_LIVE
      : process.env.DATABASE_URL_LOCAL;

  console.log(DB, process.env.DATABASE_URL_LOCAL);

  try {
    await mongoose.connect(DB);
    console.log("Connected to MongoDB server");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }
};

module.exports = { connectToDatabase };
