const express = require("express");
const QRCode = require("qrcode");
const Event = require("../models/Event");
const Guest = require("../models/Guest");
// const sendMail = require('../utils/sendMail');
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// ADD GUEST
router.post("/events/:eventId/guests", requireAuth, async (req, res) => {
  try {     
    const { eventId } = req.params;
    const { name, email, phone, gender, race, age, address } = req.body;

    const event = await Event.findOne({
      _id: eventId,
      hostId: req.user._id
    });

    if (!event) return res.status(404).json({ msg: "Event not found" });

    // Prevent adding guests if event already happened
    const eventDateTime = new Date(event.date);
    const [hours, minutes] = event.time.split(":");
    eventDateTime.setHours(hours, minutes, 0, 0);

    if (eventDateTime < new Date()) {
      return res.status(400).json({ msg: "Event already held" });
    }

    // prevent duplicate guest (by email)
    const existing = await Guest.findOne({eventId, email});
    if (existing) return res.status(409).json({ message: "Guest already exists" });

    const guest = await Guest.create({ eventId, name, email, phone, gender, race, age, address });

    const qrImage = await QRCode.toDataURL(
      JSON.stringify({ eventId, guestId: guest._id })
    );

    guest.qrImage = qrImage;

    await guest.save();

    res.status(201).json({ guest });
  } catch (err) {
    console.error("Add guest error:", err);
    res.status(500).json({ error: err.message });
  }
});

//  GET GUEST
router.get("/events/:eventId/guests", requireAuth, async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findOne({
      _id: eventId,
      hostId: req.user._id
    });

    if (!event) return res.status(404).json({ message: "Event not found" });


    const guests = await Guest.find({ eventId }).sort({ createdAt: -1 });
    res.json({ guests });
  } catch (err) {
    console.error("Fetch guests error:", err);
    res.status(500).json({ error: err.message });
  }
});

// REMOVE GUEST
router.delete("/guests/:guestId", requireAuth, async (req, res) => {
  try {
    const { guestId } = req.params;
    
    // Find guest
    const guest = await Guest.findById(guestId);
    if (!guest) {
      return res.status(404).json({ message: "Guest not found" });
    }

    // Find related event
    const event = await Event.findOne({
      _id: guest.eventId,
      hostId: req.user._id
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Lock deletion after event date
    const eventDateTime = new Date(event.date);
    const [hours, minutes] = event.time.split(":");
    eventDateTime.setHours(hours, minutes, 0, 0);

    if (eventDateTime < new Date()) {
      return res.status(400).json({ msg: "Event already held, guests locked" });
    }

    // Delete guest
    await Guest.findByIdAndDelete(guestId);

    //  Update guest count
    // event.guestCount = await Guest.countDocuments({ eventId: event._id });
    // await event.save();

    res.json({ message: "Guest removed successfully" });
  } catch (err) {
    console.error("Remove guest error:", err);
    res.status(500).json({ error: err.message });
  }
});

// SEND QR TO EMAIL
// router.post('/send-qr', requireAuth, async (req, res) => {
//   try {
//     const { email, qrImage, name } = req.body;

//     if (!email || !qrImage) {
//       return res.status(400).json({ message: 'Missing email or QR image' });
//     }

//     await sendMail({
//       to: email,
//       subject: 'Your Event QR Code',
//       text: `Hello ${name || ''}, your QR code is attached.`,
//       attachmentUrl: qrImage
//     });

//     res.json({ message: 'Email sent successfully' });
//   } catch (err) {
//     console.error('SEND QR ERROR:', err);
//     res.status(500).json({ message: 'Failed to send email' });
//   }
// });

// router.get('/mail-test', async (req, res) => {
//   try {
//     await sendMail({
//       to: process.env.MAIL_USER,
//       subject: 'Test Mail',
//       text: 'If you see this, SMTP works',
//     });

//     res.json({ ok: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });



module.exports = router;