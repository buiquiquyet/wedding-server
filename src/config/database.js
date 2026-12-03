const mongoose = require("mongoose");
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

let connectionPromise = null;

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    if (!connectionPromise) {
      connectionPromise = mongoose
        .connect(process.env.MONGODB_URI, {
          serverSelectionTimeoutMS: 15000,
        })
        .then(() => {
          console.log(
            "MongoDB connected:",
            mongoose.connection.host
          );

          return mongoose.connection;
        })
        .catch((error) => {
          connectionPromise = null;
          throw error;
        });
    }

    return await connectionPromise;
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
};

module.exports = connectDB;