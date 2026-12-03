
const express = require("express");
const cors = require("cors");

const guestRoutes = require("./routes/guest.routes");
const wishRoutes = require("./routes/wish.routes");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      process.env.CLIENT_URL,
    ],
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Wedding API is running!",
  });
});

app.use("/api/guests", guestRoutes);
app.use("/api/wishes", wishRoutes);

module.exports = app;
