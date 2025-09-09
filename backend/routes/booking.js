const express = require("express");
const Booking = require("../models/Booking");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Passenger: Book a ticket
router.post("/", protect, async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Booking failed" });
  }
});

// Passenger: View own bookings
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ email: req.user.email });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

// Admin: Approve/Reject booking
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: "Failed to update booking" });
  }
});

module.exports = router;
