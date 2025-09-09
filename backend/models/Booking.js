const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  passengerName: { type: String, required: true },
  contact: { type: String, required: true },
  email: { type: String, required: true },
  flightNumber: { type: String, required: true },
  journeyDate: { type: Date, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  totalPassengers: { type: Number, required: true },
  assistanceRequired: { type: Boolean, default: false },
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" }
});

module.exports = mongoose.model("Booking", bookingSchema);
