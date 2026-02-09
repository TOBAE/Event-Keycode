const mongoose = require("mongoose");

const guestSchema = new mongoose.Schema({
  eventId:   { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  name:      { type: String, required: true },
  email:     { type: String, required: true },
  phone:     { type: String, required: true },
  gender:     { type: String, required: true },
  race:     { type: String, required: true },
  age:     { type: String, required: true },
  address:     { type: String, required: true },
  qrImage:   { type: String }, // data URL for quick display
  checkedIn: { type: Boolean, default: false },
  checkedInAt: { type: Date, default: null },
  sentQr: { type: Boolean, default: false },
  sentAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model("Guest", guestSchema);