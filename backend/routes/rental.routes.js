import express from "express";
import {
  createRental,
  getMyRentals,
  getOwnerRentals,
  getRentalById,
  updateRentalStatus,
  requestExtension,
  approveExtension,
  rejectExtension,
  getMyStats,
  testReminderEmail,
} from "../controllers/rentalController.js";
import protect from "../middleware/authMiddleware.js"; // ✅ default import fix

const router = express.Router();

// ── Stats ──────────────────────────────────────────────────────────
router.get("/stats", protect, getMyStats);

// ── Owner view — jo listings maine di hain rent pe ───────────────
router.get("/owner", protect, getOwnerRentals);

// ── Dev Test — ✅ /:id se PEHLE hona zaroori hai, warna "test-email" ko ID samjhega
router.get("/test-email", protect, testReminderEmail);

// ── CRUD ───────────────────────────────────────────────────────────
router.post("/", protect, createRental);
router.get("/", protect, getMyRentals);
router.get("/:id", protect, getRentalById);
router.patch("/:id/status", protect, updateRentalStatus);

// ── Extensions ─────────────────────────────────────────────────────
router.post("/:id/extend", protect, requestExtension);
router.patch("/:id/extensions/:extensionId/approve", protect, approveExtension);
router.patch("/:id/extensions/:extensionId/reject", protect, rejectExtension);

export default router;