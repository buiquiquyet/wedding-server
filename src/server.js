require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
  console.error("getGuests error:", error);
  res.status(500).json({
    success: false,
    message: "Không thể lấy danh sách khách mời",
  });
}
};

startServer();