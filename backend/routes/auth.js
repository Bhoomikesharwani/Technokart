import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  updateProfile,
  toggleLike,
  toggleSave,
  getLiked,
  getSaved,
  unlikeListing,
  unsaveListing,
} from "../controllers/authController.js";

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const makeToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

// ── Auth Routes ──────────────────────────────
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, college, department, year } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "Sab fields bharo" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already registered hai" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name, email, password: hashed,
      college: college || "", department: department || "", year: year || "",
    });

    const token = makeToken(user);
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, college: user.college, department: user.department, year: user.year, isGoogleUser: false },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Email ya password galat hai" });
    if (user.isGoogleUser) return res.status(400).json({ message: "Google se login karo" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Email ya password galat hai" });

    const token = makeToken(user);
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, college: user.college, department: user.department, year: user.year, isGoogleUser: false },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/google", async (req, res) => {
  try {
    const { credential } = req.body;
    const ticket = await client.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
    const { name, email, picture, sub } = ticket.getPayload();

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ name, email, avatar: picture, isGoogleUser: true, isVerified: email.endsWith(".ac.in") || email.endsWith(".edu"), password: sub });
    } else if (user.isGoogleUser) {
      user.avatar = picture;
      await user.save();
    }

    const token = makeToken(user);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, college: user.college, department: user.department, year: user.year, isGoogleUser: user.isGoogleUser } });
  } catch (err) {
    res.status(401).json({ message: "Google login fail hua" });
  }
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
});

// ── Profile Update ───────────────────────────
router.put("/update-profile", authMiddleware, updateProfile);

// ── Like / Save / Unlike / Unsave ───────────
router.post("/like/:listingId", authMiddleware, toggleLike);
router.post("/save/:listingId", authMiddleware, toggleSave);
router.get("/liked", authMiddleware, getLiked);
router.get("/saved", authMiddleware, getSaved);
router.delete("/unlike/:listingId", authMiddleware, unlikeListing);
router.delete("/unsave/:listingId", authMiddleware, unsaveListing);

export default router;