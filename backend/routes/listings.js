import express from "express";
import multer from "multer";
import path from "path";
import Listing from "../models/Listing.js";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// GET all listings
router.get("/", async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const listings = await Listing.find(filter)
      .populate("seller", "name email phone createdAt")
      .sort({ createdAt: -1 });

    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

router.get("/my/listings", authMiddleware, async (req, res) => {
  try {
    const listings = await Listing.find({ seller: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(listings);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch listings",
      error: err.message,
    });
  }
});

// GET single listing by ID
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate(
      "seller",
      "name email phone createdAt",
    );

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// POST create listing
router.post(
  "/",
  authMiddleware,
  upload.array("images", 10),
  async (req, res) => {
    try {
      const {
        title,
        description,
        price,
        originalPrice,
        category,
        subcategory,
        condition,
        location,
        type,
        exchangeFor,
        rentalPeriod,
      } = req.body;

      // ✅ Images sirf filenames save hoti hain
      const images = req.files ? req.files.map((f) => f.filename) : [];

      const listing = new Listing({
        title,
        description,
        price: Number(price) || 0,
        originalPrice: Number(originalPrice) || 0,
        category,
        subcategory,
        condition,
        location,
        type,
        exchangeFor,
        rentalPeriod,
        images,
        seller: req.user.id,
      });

      await listing.save();
      res.status(201).json(listing);
    } catch (err) {
      res.status(500).json({ message: "Create failed", error: err.message });
    }
  },
);

// DELETE listing
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Not found" });

    if (listing.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await listing.deleteOne();
    res.json({ message: "Listing deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Listing nahi mili" });
 
    // ✅ Sirf owner delete kar sakta hai
    if (listing.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Tumhari listing nahi hai" });
    }
 
    await listing.deleteOne();
    res.json({ message: "Listing delete ho gayi" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

// Save / Unsave listing
router.post("/:id/save", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const idx = user.savedListings.indexOf(req.params.id);
    if (idx === -1) {
      user.savedListings.push(req.params.id);
    } else {
      user.savedListings.splice(idx, 1);
    }
    await user.save();
    res.json({ saved: idx === -1, savedListings: user.savedListings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
