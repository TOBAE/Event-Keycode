const express = require('express');
const router = express.Router();
const sendMail = require('../utils/sendMail');
const Guest = require('../models/Guest');
const { requireAuth } = require("../middleware/auth");

router.post('/send-qr', requireAuth, async (req, res) => {
  try {
    const { guestId, email, qrImage, name } = req.body;

    if (!email || !qrImage || !guestId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    await sendMail({
      to: email,
      subject: 'Your Event QR Code',
      text: `Hello ${name || ''}, your QR code is attached.`,
      attachmentUrl: qrImage
    });

    // ✅ Track status in DB
    await Guest.findByIdAndUpdate(guestId, {
      sentQr: true,
      sentAt: new Date()
    });

    res.json({ message: 'Email sent successfully' });
  } catch (err) {
    console.error('RESEND ERROR:', err);
    res.status(500).json({ message: 'Failed to send email' });
  }
});

module.exports = router;
