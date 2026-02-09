const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const { signAuth } = require("../utils/sign");

const router = express.Router();

function setCookie(res, token) {
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "production",
    sameSite: process.env.COOKIE_SECURE === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

router.post("/register", async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    if (!username || username.trim().length < 3) return res.status(400).json({ message: "Username must be at least 3 characters" });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: "Invalid email" });
    if (!password || password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password))
      return res.status(400).json({ message: "Weak password: min 8 chars, 1 uppercase, 1 number" });
    if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

    const exists = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username }] });
    if (exists) return res.status(409).json({ success: false, message: "Email or Username already in use" });

    const hashed = await bcrypt.hash(password, 12);

    const user = await User.create({ username: username.trim(), email: email.toLowerCase(), password: hashed });

    const token = signAuth(user._id.toString());
    setCookie(res, token);

    res.status(201).json({ 
     success: true,
     message: "User registered successfully",
     token,
     user: { 
      id: user._id, 
      username: user.username, 
      email: user.email 
     } 
    });
  } catch (e) {
    console.error("Register error:", e);
    res.status(500).json({success: false, message: "Server error", error: e.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;

    const user = await User.findOne({
      $or: [{ email: (emailOrUsername || "").toLowerCase() }, { username: emailOrUsername }]
    });
    if (!user) return res.status(401).json({success: false, message: "Invalid username or password" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({success: false, message: "Invalid username or password" });

    const token = signAuth(user._id.toString());
    setCookie(res, token);

     return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username
      }
    });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
    console.error("Login error:", e);
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: process.env.COOKIE_SECURE === "true" ? "none" : "lax"
  });
  res.json({ message: "Logged out" });
});

module.exports = router;