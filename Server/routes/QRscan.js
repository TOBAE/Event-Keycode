router.post("/scan", async (req, res) => {
  const { eventId, email } = req.body; 

  const event = await Event.findById(eventId);
  if (!event) return res.status(404).json({ msg: "Event not found" });

  const guest = event.guests.find(g => g.email === email);
  if (!guest) return res.status(404).json({ msg: "Guest not registered for event" });

  res.json({
    event: event.name,
    guest: guest.name,
    email: guest.email,
    phone: guest.phone,
    venue: event.venue,
    date: event.date,
  });
});
