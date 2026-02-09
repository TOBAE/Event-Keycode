const jwt = require("jsonwebtoken");

function signAuth(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });
}

function signQrToken({ eventId, guestId }) {
  return jwt.sign({ eventId, guestId }, process.env.JWT_SECRET, {
    expiresIn: process.env.QR_TOKEN_EXPIRES || "30d"
  });
}

module.exports = { signAuth, signQrToken };