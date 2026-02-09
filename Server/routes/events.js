const express = require("express");
const Event = require("../models/Event");
// const Guest = require("../models/Guest");
// const QRCode = require("qrcode");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

// CREATE EVENT
router.post("/", requireAuth, async (req, res) => {
  try {
    console.log("CREATE EVENT BODY:", req.body); 

    const userId = req.user.id || req.user._id;

    const event = await Event.create({
      title: req.body.title,
      venue: req.body.venue,
      date: req.body.date,
      time: req.body.time,
      duration: Number(req.body.duration),
      hostId: userId
    });
    res.status(201).json(event);
  } catch (err) {
    console.error("CREATE EVENT ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET ALL EVENTS
router.get("/", requireAuth, async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  // console.log("AUTH USER:", req.user);
  const userId = req.user.id || req.user._id;

  const events = await Event.find({ hostId: userId }).sort({ date: 1 });
  res.json(events);
});

// GET EVENT DETAILS
router.get("/:id", requireAuth, async (req, res) => {
   console.log("REQ.USER:", req.user);
  console.log("PARAM ID:", req.params.id);
  
  const userId = req.user.id || req.user._id;
  const event = await Event.findOne({
    _id: req.params.id,
    hostId: userId
  });

   console.log("EVENT FOUND:", event);

  if (!event) return res.status(404).json({ message: "Event not found"});
  res.json(event);
});

// DELETE EVENT
router.delete("/:id", requireAuth, async (req, res) => {
  const userId = req.user.id || req.user._id;

  const event = await Event.findOneAndDelete({
    _id: req.params.id,
    hostId: userId
  });

  if (!event) {
    return res.status(404).json({ message: "Event not found or unauthorized" });
  }

  res.json({ message: "Event deleted" });
});

module.exports = router;