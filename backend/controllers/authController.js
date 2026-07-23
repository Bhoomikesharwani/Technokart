import User from "../models/User.js";
import Listing from "../models/Listing.js";

// ─────────────────────────────────────────────
// PUT /api/auth/update-profile
// ─────────────────────────────────────────────
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, bio, profileImage, college, branch, year, department } = req.body;

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, bio, profileImage, college, branch, year, department },
      { new: true, runValidators: true }
    ).select("-password");

    res.json({ user: updated });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ message: "Profile update failed" });
  }
};

// ─────────────────────────────────────────────
// POST /api/auth/like/:listingId — toggle like
// ─────────────────────────────────────────────
export const toggleLike = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const listingId = req.params.listingId;

    const isLiked = user.liked.some((id) => id.toString() === listingId);

    if (isLiked) {
      user.liked = user.liked.filter((id) => id.toString() !== listingId);
    } else {
      user.liked.push(listingId);
    }

    await user.save();
    res.json({ liked: !isLiked, likedList: user.liked });
  } catch (err) {
    res.status(500).json({ message: "Like toggle failed" });
  }
};

// ─────────────────────────────────────────────
// POST /api/auth/save/:listingId — toggle save
// ─────────────────────────────────────────────
export const toggleSave = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const listingId = req.params.listingId;

    const isSaved = user.saved.some((id) => id.toString() === listingId);

    if (isSaved) {
      user.saved = user.saved.filter((id) => id.toString() !== listingId);
    } else {
      user.saved.push(listingId);
    }

    await user.save();
    res.json({ saved: !isSaved, savedList: user.saved });
  } catch (err) {
    res.status(500).json({ message: "Save toggle failed" });
  }
};

// ─────────────────────────────────────────────
// GET /api/auth/liked — user ke liked listings
// ─────────────────────────────────────────────
export const getLiked = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: "liked",
        populate: { path: "seller", select: "name" },
      });
    res.json(user.liked || []);
  } catch (err) {
    res.status(500).json({ message: "Liked fetch failed" });
  }
};

// ─────────────────────────────────────────────
// GET /api/auth/saved — user ke saved listings
// ─────────────────────────────────────────────
export const getSaved = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: "saved",
        populate: { path: "seller", select: "name" },
      });
    res.json(user.saved || []);
  } catch (err) {
    res.status(500).json({ message: "Saved fetch failed" });
  }
};

// ─────────────────────────────────────────────
// DELETE /api/auth/unlike/:listingId
// ─────────────────────────────────────────────
export const unlikeListing = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.liked = user.liked.filter((id) => id.toString() !== req.params.listingId);
    await user.save();
    res.json({ message: "Unliked", likedList: user.liked });
  } catch (err) {
    res.status(500).json({ message: "Unlike failed" });
  }
};

// ─────────────────────────────────────────────
// DELETE /api/auth/unsave/:listingId
// ─────────────────────────────────────────────
export const unsaveListing = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.saved = user.saved.filter((id) => id.toString() !== req.params.listingId);
    await user.save();
    res.json({ message: "Unsaved", savedList: user.saved });
  } catch (err) {
    res.status(500).json({ message: "Unsave failed" });
  }
};