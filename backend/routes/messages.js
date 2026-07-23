import express from "express";
import Message from "../models/Message.js";
import  protect  from "../middleware/authMiddleware.js"; // ✅ auth middleware

const router = express.Router();

// ─────────────────────────────────────────────
// GET /api/messages — logged-in user ke saare threads
// ─────────────────────────────────────────────
router.get("/", protect, async (req, res) => {
  try {
    const myId = req.user._id;

    // Woh saare messages jisme main sender ya receiver hoon
    const messages = await Message.find({
      $or: [{ sender: myId }, { receiver: myId }],
    })
      .populate("sender", "name")
      .populate("receiver", "name")
      .populate("listingId", "title price images")
      .sort({ createdAt: -1 });

    // Group by (otherUser + listingId) — unique threads banana
    const threadMap = new Map();

    messages.forEach((msg) => {
      if (!msg.listingId) return; // safety check

      const otherUser =
        msg.sender._id.toString() === myId.toString()
          ? msg.receiver
          : msg.sender;

      const key = `${otherUser._id}_${msg.listingId._id}`;

      if (!threadMap.has(key)) {
        threadMap.set(key, {
          otherUser: { _id: otherUser._id, name: otherUser.name },
          listingId: msg.listingId._id,
          listingTitle: msg.listingId.title,
          listingImage: msg.listingId.images?.[0] || "",
          listingPrice: msg.listingId.price,
          lastMessage: msg.text,
          lastTime: msg.createdAt,
        });
      }
    });

    res.json(Array.from(threadMap.values()));
  } catch (err) {
    console.error("Threads fetch error:", err);
    res.status(500).json({ message: "Failed to fetch threads" });
  }
});

// ─────────────────────────────────────────────
// GET /api/messages/conversation — specific conversation
// ─────────────────────────────────────────────
router.get("/conversation", protect, async (req, res) => {
  try {
    const myId = req.user._id;
    const { listingId, otherUserId } = req.query;

    if (!listingId || !otherUserId) {
      return res.status(400).json({ message: "listingId and otherUserId required" });
    }

    // Sirf un dono ke beech ke messages — is listing ke liye
    const messages = await Message.find({
      listingId,
      $or: [
        { sender: myId, receiver: otherUserId },
        { sender: otherUserId, receiver: myId },
      ],
    })
      .populate("sender", "name")
      .populate("receiver", "name")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error("Conversation fetch error:", err);
    res.status(500).json({ message: "Conversation fetch failed" });
  }
});

// ─────────────────────────────────────────────
// POST /api/messages — message send karo
// ─────────────────────────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const senderId = req.user._id; // ✅ token se liya, body se nahi
    const { listingId, receiverId, text } = req.body;

    if (!listingId || !receiverId || !text?.trim()) {
      return res.status(400).json({ message: "listingId, receiverId, text — sab required hain" });
    }

    if (senderId.toString() === receiverId) {
      return res.status(400).json({ message: "Apne aap ko message nahi kar sakte" });
    }

    const newMessage = await Message.create({
      sender: senderId,
      receiver: receiverId,
      listingId,
      text: text.trim(),
    });

    const populated = await Message.findById(newMessage._id)
      .populate("sender", "name")
      .populate("receiver", "name")
      .populate("listingId", "title price images");

    res.status(201).json(populated);
  } catch (err) {
    console.error("Message send error:", err);
    res.status(500).json({ message: "Message send failed" });
  }
});

export default router;