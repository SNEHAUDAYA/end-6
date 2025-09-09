const express = require("express");
const Flight = require("../models/Flight");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Add flight (Admin only)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json(flight);
  } catch (error) {
    res.status(500).json({ message: "Failed to add flight" });
  }
});

// Get all flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch flights" });
  }
});

module.exports = router;
