
const mongoose = require("mongoose");

const wishSchema = new mongoose.Schema(
  {
    guestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guest",
      default: null,
      index: true,
    },

    guestName: {
      type: String,
      required: true,
      trim: true,
      default: "Bạn",
    },

    message: {
      type: String,
      required: [true, "Lời chúc không được để trống"],
      trim: true,
      minlength: [2, "Lời chúc quá ngắn"],
      maxlength: [1000, "Lời chúc tối đa 1000 ký tự"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Wish", wishSchema);
