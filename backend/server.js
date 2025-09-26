// server.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import twilio from "twilio";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import authRoutes from "./routes/authRoutes.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* =======================
   SCHEMAS & MODELS
======================= */

// IPO Schema
const ipoSchema = new mongoose.Schema({
  companyName: String,
  openDate: String,
  closeDate: String,
  issueSize: String,
  issueType: String,
  listingDate: String,
  status: String,
  ipoPrice: String,
  listingPrice: String,
  listingGain: String,
  cmp: String,
  currentReturn: String,
  logoUrl: String,
});
const IPO = mongoose.models.IPO || mongoose.model("IPO", ipoSchema);

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});
const User = mongoose.models.User || mongoose.model("User", userSchema);

// QuickLink Schema
const quickLinkSchema = new mongoose.Schema({
  title: String,
  url: String,
});
const QuickLink = mongoose.models.QuickLink || mongoose.model("QuickLink", quickLinkSchema);

/* =======================
   FILE UPLOAD CONFIG
======================= */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Create uploads dir if missing
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}
app.use("/uploads", express.static(uploadsDir));

/* =======================
   ROUTES
======================= */

// Auth routes
app.use("/api/auth", authRoutes);

// Fetch User Data
app.get("/api/user/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= IPO ROUTES =================

// Get all IPOs
app.get("/api/ipos", async (req, res) => {
  try {
    const ipos = await IPO.find();
    res.json(ipos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// alias for frontend calling /api/ipo
app.get("/api/ipo", async (req, res) => {
  try {
    const ipos = await IPO.find();
    res.json(ipos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new IPO
app.post("/api/ipos", upload.single("logo"), async (req, res) => {
  try {
    const ipoData = req.body;
    if (req.file) {
      ipoData.logoUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    }

    // Validate required fields
    const requiredFields = [
      "companyName",
      "openDate",
      "closeDate",
      "issueSize",
      "issueType",
      "listingDate",
      "status",
      "ipoPrice",
      "listingPrice",
      "listingGain",
      "cmp",
      "currentReturn",
    ];
    for (let field of requiredFields) {
      if (!ipoData[field]) {
        return res.status(400).json({ error: `${field} is required` });
      }
    }

    const newIPO = new IPO(ipoData);
    await newIPO.save();
    res.status(201).json(newIPO);
  } catch (err) {
    console.error("Error saving IPO:", err);
    res.status(500).json({ error: "Internal Server Error", details: err.message });
  }
});

// Update IPO
app.put("/api/ipos/:id", upload.single("logo"), async (req, res) => {
  try {
    const { id } = req.params;
    const ipoData = req.body;

    if (req.file) {
      ipoData.logoUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    }

    const existingIPO = await IPO.findById(id);
    if (!existingIPO) return res.status(404).json({ message: "IPO not found" });

    const updatedIPO = await IPO.findByIdAndUpdate(id, ipoData, { new: true });
    res.json(updatedIPO);
  } catch (err) {
    console.error("Error updating IPO:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete IPO
app.delete("/api/ipos/:id", async (req, res) => {
  try {
    const deletedIPO = await IPO.findByIdAndDelete(req.params.id);
    if (!deletedIPO) return res.status(404).json({ message: "IPO not found" });
    res.json({ message: "IPO Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// QuickLinks
app.get("/api/quicklinks", async (req, res) => {
  try {
    const quickLinks = await QuickLink.find();
    res.json(quickLinks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   TWILIO SMS
======================= */

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;
const client = twilio(accountSid, authToken);

app.post("/api/send-sms", async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) {
      return res.status(400).json({ message: "Phone number is required" });
    }
    const message = await client.messages.create({
      body: "🚀 Tap here to download BLUESTOCK and take control of the stock market today! 📈📊 [Download Link]",
      messagingServiceSid,
      to: phoneNumber,
    });
    res.json({ success: true, message: "SMS sent successfully!", sid: message.sid });
  } catch (error) {
    console.error("Twilio Error:", error);
    res.status(500).json({ success: false, message: "Failed to send SMS", error: error.message });
  }
});

/* =======================
   DEFAULT ROUTE
======================= */
app.get("/", (req, res) => {
  res.send("API is running...");
});

/* =======================
   START SERVER
======================= */
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
