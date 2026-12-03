const express = require("express");

const router = express.Router();

const {
  getGuests,
  getGuestBySlug,
  createGuest,
  updateGuest,
  deleteGuest,
} = require("../controllers/guest.controller");

router.get("/", getGuests);
router.get("/slug/:slug", getGuestBySlug);
router.post("/", createGuest);
router.put("/:id", updateGuest);
router.delete("/:id", deleteGuest);

module.exports = router;