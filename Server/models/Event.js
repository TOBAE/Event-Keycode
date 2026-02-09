const mongoose = require("mongoose");

// const GuestSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   phone: String,
//   qrCode: String,   // QR code string.
// });

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  venue: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  duration: { type: Number, required: true },
  // guests: [GuestSchema],
  // guestCount: { type: Number, default: 0 }
  hostId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Event", EventSchema);