require("dotenv").config();
const express = require("express");
const QRCode = require("qrcode");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require ("cookie-parser");
const dotenv = require ("dotenv");
// const bodyParser = require("body-parser");
const app = express();

app.use(express.json());
// app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));


const authRoutes = require("./routes/auth");
const eventRoutes = require("./routes/events");
const guestRoutes = require("./routes/guests");
const verifyRoutes = require("./routes/verify");
const sendQrRoute = require('./routes/sendQr');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Mongo error:", err.message));


app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api", guestRoutes);
app.use("/api/verify-qr", verifyRoutes);
app.use('/api', sendQrRoute);


app.get("/", (_req, res) => res.send("OK")); 

// app.get("/health", (req, res) => {
//   res.json({ status: "ok" });
// });

app._router.stack.forEach(r => {
  if (r.route && r.route.path) {
    console.log(r.route.path);
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));