const express = require("express");
const jwt = require("jsonwebtoken");
const Guest = require("../models/Guest");
const Event = require("../models/Event");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ valid: false, message: "Missing token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const guest = await Guest.findById(decoded.guestId);
    if (!guest) return res.status(200).json({ valid: false, message: "Guest not found" });

    if (guest.eventId.toString() !== decoded.eventId) {
      return res.status(200).json({ valid: false, message: "Event mismatch" });
    }

    const ev = await Event.findById(decoded.eventId);
    if (!ev) return res.status(200).json({ valid: false, message: "Event not found" });

    if (!guest.checkedIn) {
      guest.checkedIn = true;
      guest.checkedInAt = new Date();
      await guest.save();
    }

    return res.json({
      valid: true,
      message: "Guest checked in",
      guest: { id: guest._id, name: guest.name, email: guest.email, checkedIn: guest.checkedIn, checkedInAt: guest.checkedInAt }
    });
  } catch (e) {
    return res.status(200).json({ valid: false, message: "Invalid or expired token" });
  }
});

module.exports = router;