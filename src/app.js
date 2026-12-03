const express = require("express");
const cors = require("cors");

const guestRoutes = require("./routes/guest.routes");
const wishRoutes = require("./routes/wish.routes");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://vantuyenthudieuhappywedding-one.vercel.app",
  process.env.CLIENT_URL,
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Cho phép request không có origin (như curl, Postman, server-to-server)
    if (!origin) return callback(null, true);

    // Chuẩn hóa bỏ dấu / ở cuối nếu lỡ cấu hình dư
    const normalizedOrigin = origin.replace(/\/$/, "");
    const normalizedAllowed = allowedOrigins.map((item) => item.replace(/\/$/, ""));

    if (normalizedAllowed.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Đặt CORS ở ngay đầu và xử lý preflight OPTIONS
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

app.use(express.json());