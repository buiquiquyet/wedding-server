const express = require("express");
const cors = require("cors");

const guestRoutes = require("./routes/guest.routes");
const wishRoutes = require("./routes/wish.routes");
const connectDB = require("./config/database");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://vantuyenthudieuhappywedding-one.vercel.app",
  process.env.CLIENT_URL,
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    const normalizedOrigin = origin.replace(/\/$/, "");
    const normalizedAllowed = allowedOrigins.map((item) =>
      item.replace(/\/$/, "")
    );

    if (normalizedAllowed.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("MongoDB connection error:", error);

    res.status(503).json({
      success: false,
      message: "Không thể kết nối MongoDB",
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Wedding API is running!",
  });
});

app.use("/api/guests", guestRoutes);
app.use("/api/wishes", wishRoutes);

module.exports = app;