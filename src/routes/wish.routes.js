
const express = require("express");
const router = express.Router();

const {
  createWish,
  getWishes,
  deleteWish,
} = require("../controllers/wish.controller");

// Khách gửi lời chúc
router.post("/", createWish);

// Admin xem lời chúc
router.get("/", getWishes);

// Admin xóa lời chúc
router.delete("/:id", deleteWish);

module.exports = router;
