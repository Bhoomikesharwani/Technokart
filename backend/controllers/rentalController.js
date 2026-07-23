// import Rental from "../models/Rental.js";
// import Listing from "../models/Listing.js";
// import { sendReminderEmail } from "../services/emailService.js";

// // ── Create Rental — listing se link karke ─────────────────────────
// export const createRental = async (req, res) => {
//   try {
//     const { listingId, startDate, endDate, notes } = req.body;

//     if (!listingId || !startDate || !endDate) {
//       return res.status(400).json({ success: false, message: "listingId, startDate, endDate required hai" });
//     }

//     const listing = await Listing.findById(listingId);
//     if (!listing) return res.status(404).json({ success: false, message: "Listing nahi mili" });

//     if (listing.type !== "rent") {
//       return res.status(400).json({ success: false, message: "Ye listing rent ke liye nahi hai" });
//     }

//     if (listing.seller.toString() === req.user._id.toString()) {
//       return res.status(400).json({ success: false, message: "Apni hi listing rent nahi kar sakte" });
//     }

//     const start = new Date(startDate);
//     const end = new Date(endDate);
//     const days = Math.max(1, Math.ceil((end - start) / 86400000));

//     const rental = await Rental.create({
//       user: req.user._id,
//       owner: listing.seller,
//       listing: listing._id,
//       product: {
//         name: listing.title,
//         category: listing.category,
//         image: listing.images?.[0] || "",
//       },
//       startDate: start,
//       endDate: end,
//       dailyRate: listing.price,
//       depositAmount: Math.round(listing.price * days * 0.3), // 30% deposit estimate
//       notes,
//     });

//     res.status(201).json({ success: true, rental });
//   } catch (err) {
//     console.error("Create rental error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Get My Rentals (jo maine rent kiye) ───────────────────────────
// export const getMyRentals = async (req, res) => {
//   try {
//     const { status, page = 1, limit = 20 } = req.query;

//     const filter = { user: req.user._id };
//     if (status) filter.status = status;

//     const rentals = await Rental.find(filter)
//       .populate("owner", "name phone")
//       .populate("listing", "title images")
//       .sort({ createdAt: -1 })
//       .skip((page - 1) * limit)
//       .limit(Number(limit));

//     const total = await Rental.countDocuments(filter);

//     res.json({ success: true, rentals, total, page: Number(page) });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Get rentals jo MERI listing pe hue (owner view) ───────────────
// export const getOwnerRentals = async (req, res) => {
//   try {
//     const rentals = await Rental.find({ owner: req.user._id })
//       .populate("user", "name phone")
//       .populate("listing", "title images")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, rentals });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Get Single Rental ─────────────────────────────────────────────
// export const getRentalById = async (req, res) => {
//   try {
//     const rental = await Rental.findOne({
//       _id: req.params.id,
//       $or: [{ user: req.user._id }, { owner: req.user._id }],
//     })
//       .populate("owner", "name phone")
//       .populate("user", "name phone")
//       .populate("listing", "title images");

//     if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

//     res.json({ success: true, rental });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Update Status ─────────────────────────────────────────────────
// export const updateRentalStatus = async (req, res) => {
//   try {
//     const { status } = req.body;
//     const validStatuses = ["booked", "approved", "picked_up", "active", "returning", "completed", "cancelled"];

//     if (!validStatuses.includes(status)) {
//       return res.status(400).json({ success: false, message: "Invalid status" });
//     }

//     // ✅ User ya owner dono status update kar sakte hain (apne apne stage pe)
//     const rental = await Rental.findOneAndUpdate(
//       { _id: req.params.id, $or: [{ user: req.user._id }, { owner: req.user._id }] },
//       { status, ...(status === "completed" ? { returnedAt: new Date() } : {}) },
//       { new: true }
//     );

//     if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

//     res.json({ success: true, rental });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Request Extension ─────────────────────────────────────────────
// export const requestExtension = async (req, res) => {
//   try {
//     const { days } = req.body;

//     if (!days || days < 1) {
//       return res.status(400).json({ success: false, message: "Valid days bhejo" });
//     }

//     const rental = await Rental.findOne({ _id: req.params.id, user: req.user._id }).populate("owner", "name email");
//     if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });
//     if (!["active", "picked_up"].includes(rental.status)) {
//       return res.status(400).json({ success: false, message: "Sirf active rental extend ho sakti hai" });
//     }

//     const extraCharge = days * rental.dailyRate;
//     const newEndDate = new Date(rental.endDate.getTime() + days * 86400000);

//     rental.extensionRequests.push({ requestedDays: days, extraCharge, newEndDate });
//     await rental.save();

//     res.json({ success: true, message: "Extension request bheji gayi", extraCharge, newEndDate });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Approve Extension (Owner) ─────────────────────────────────────
// export const approveExtension = async (req, res) => {
//   try {
//     const { extensionId } = req.params;

//     const rental = await Rental.findOne({ _id: req.params.id, owner: req.user._id }).populate("user", "name email");
//     if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

//     const ext = rental.extensionRequests.id(extensionId);
//     if (!ext) return res.status(404).json({ success: false, message: "Extension request nahi mili" });
//     if (ext.status !== "pending") return res.status(400).json({ success: false, message: "Already processed" });

//     ext.status = "approved";
//     rental.endDate = ext.newEndDate;
//     rental.remindersSent = { threeDays: false, oneDay: false, sameDay: false, overdue: false };
//     await rental.save();

//     if (rental.user?.email) {
//       await sendReminderEmail(rental.user.email, rental.user.name, rental, "extension_approved", {
//         extensionDays: ext.requestedDays,
//         newDate: ext.newEndDate,
//       });
//     }

//     res.json({ success: true, message: "Extension approved", rental });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Reject Extension (Owner) ──────────────────────────────────────
// export const rejectExtension = async (req, res) => {
//   try {
//     const { extensionId } = req.params;

//     const rental = await Rental.findOne({ _id: req.params.id, owner: req.user._id });
//     if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

//     const ext = rental.extensionRequests.id(extensionId);
//     if (!ext) return res.status(404).json({ success: false, message: "Extension nahi mili" });

//     ext.status = "rejected";
//     await rental.save();

//     res.json({ success: true, message: "Extension rejected" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Stats (My Dashboard) ──────────────────────────────────────────
// export const getMyStats = async (req, res) => {
//   try {
//     const userId = req.user._id;

//     const [active, dueSoon, completed, spentAgg] = await Promise.all([
//       Rental.countDocuments({ user: userId, status: { $in: ["active", "picked_up"] } }),
//       Rental.countDocuments({
//         user: userId,
//         status: { $in: ["active", "picked_up"] },
//         endDate: { $lte: new Date(Date.now() + 2 * 86400000) },
//       }),
//       Rental.countDocuments({ user: userId, status: "completed" }),
//       Rental.aggregate([
//         { $match: { user: userId } },
//         { $group: { _id: null, total: { $sum: "$depositAmount" } } },
//       ]),
//     ]);

//     res.json({
//       success: true,
//       stats: {
//         activeRentals: active,
//         dueSoon,
//         completedRentals: completed,
//         totalSpent: spentAgg[0]?.total || 0,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ── Manual Test Email (Dev only) ──────────────────────────────────
// export const testReminderEmail = async (req, res) => {
//   try {
//     const rental = await Rental.findOne({ user: req.user._id }).populate("user", "name email");
//     if (!rental) return res.status(404).json({ success: false, message: "Koi rental nahi" });

//     await sendReminderEmail(rental.user.email, rental.user.name, rental, "3days");
//     res.json({ success: true, message: "Test email bheja gaya!" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };


import Rental from "../models/Rental.js";
import Listing from "../models/Listing.js";
import { sendReminderEmail } from "../services/emailService.js";

// ── Create Rental — listing se link karke ─────────────────────────
export const createRental = async (req, res) => {
  try {
    const { listingId, startDate, endDate, notes } = req.body;

    if (!listingId || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: "listingId, startDate, endDate required hai" });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ success: false, message: "Listing nahi mili" });

    if (listing.type !== "rent") {
      return res.status(400).json({ success: false, message: "Ye listing rent ke liye nahi hai" });
    }

    if (listing.seller.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: "Apni hi listing rent nahi kar sakte" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.max(1, Math.ceil((end - start) / 86400000));

    const rental = await Rental.create({
      user: req.user._id,
      owner: listing.seller,
      listing: listing._id,
      product: {
        name: listing.title,
        category: listing.category,
        image: listing.images?.[0] || "",
      },
      startDate: start,
      endDate: end,
      dailyRate: listing.price,
      depositAmount: Math.round(listing.price * days * 0.3), // 30% deposit estimate
      notes,
    });

    res.status(201).json({ success: true, rental });
  } catch (err) {
    console.error("Create rental error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Get My Rentals (jo maine rent kiye) ───────────────────────────
export const getMyRentals = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const filter = { user: req.user._id };
    if (status) filter.status = status;

    const rentals = await Rental.find(filter)
      .populate("owner", "name phone")
      .populate("listing", "title images")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Rental.countDocuments(filter);

    res.json({ success: true, rentals, total, page: Number(page) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Get rentals jo MERI listing pe hue (owner view) ───────────────
export const getOwnerRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ owner: req.user._id })
      .populate("user", "name phone")
      .populate("listing", "title images")
      .sort({ createdAt: -1 });

    res.json({ success: true, rentals });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Get Single Rental ─────────────────────────────────────────────
export const getRentalById = async (req, res) => {
  try {
    const rental = await Rental.findOne({
      _id: req.params.id,
      $or: [{ user: req.user._id }, { owner: req.user._id }],
    })
      .populate("owner", "name phone")
      .populate("user", "name phone")
      .populate("listing", "title images");

    if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

    res.json({ success: true, rental });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Update Status ─────────────────────────────────────────────────
export const updateRentalStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["booked", "approved", "picked_up", "active", "returning", "completed", "cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    // ✅ User ya owner dono status update kar sakte hain (apne apne stage pe)
    const rental = await Rental.findOneAndUpdate(
      { _id: req.params.id, $or: [{ user: req.user._id }, { owner: req.user._id }] },
      { status, ...(status === "completed" ? { returnedAt: new Date() } : {}) },
      { new: true }
    );

    if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

    res.json({ success: true, rental });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Request Extension ─────────────────────────────────────────────
export const requestExtension = async (req, res) => {
  try {
    const { days } = req.body;

    if (!days || days < 1) {
      return res.status(400).json({ success: false, message: "Valid days bhejo" });
    }

    const rental = await Rental.findOne({ _id: req.params.id, user: req.user._id }).populate("owner", "name email");
    if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });
    if (!["active", "picked_up"].includes(rental.status)) {
      return res.status(400).json({ success: false, message: "Sirf active rental extend ho sakti hai" });
    }

    const extraCharge = days * rental.dailyRate;
    const newEndDate = new Date(rental.endDate.getTime() + days * 86400000);

    rental.extensionRequests.push({ requestedDays: days, extraCharge, newEndDate });
    await rental.save();

    res.json({ success: true, message: "Extension request bheji gayi", extraCharge, newEndDate });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Approve Extension (Owner) ─────────────────────────────────────
export const approveExtension = async (req, res) => {
  try {
    const { extensionId } = req.params;

    const rental = await Rental.findOne({ _id: req.params.id, owner: req.user._id }).populate("user", "name email");
    if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

    const ext = rental.extensionRequests.id(extensionId);
    if (!ext) return res.status(404).json({ success: false, message: "Extension request nahi mili" });
    if (ext.status !== "pending") return res.status(400).json({ success: false, message: "Already processed" });

    ext.status = "approved";
    rental.endDate = ext.newEndDate;
    rental.remindersSent = { threeDays: false, oneDay: false, sameDay: false, overdue: false };
    await rental.save();

    if (rental.user?.email) {
      await sendReminderEmail(rental.user.email, rental.user.name, rental, "extension_approved", {
        extensionDays: ext.requestedDays,
        newDate: ext.newEndDate,
      });
    }

    res.json({ success: true, message: "Extension approved", rental });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Reject Extension (Owner) ──────────────────────────────────────
export const rejectExtension = async (req, res) => {
  try {
    const { extensionId } = req.params;

    const rental = await Rental.findOne({ _id: req.params.id, owner: req.user._id });
    if (!rental) return res.status(404).json({ success: false, message: "Rental nahi mili" });

    const ext = rental.extensionRequests.id(extensionId);
    if (!ext) return res.status(404).json({ success: false, message: "Extension nahi mili" });

    ext.status = "rejected";
    await rental.save();

    res.json({ success: true, message: "Extension rejected" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Stats (My Dashboard) ──────────────────────────────────────────
export const getMyStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [active, dueSoon, completed, spentAgg] = await Promise.all([
      Rental.countDocuments({ user: userId, status: { $in: ["active", "picked_up"] } }),
      Rental.countDocuments({
        user: userId,
        status: { $in: ["active", "picked_up"] },
        endDate: { $lte: new Date(Date.now() + 2 * 86400000) },
      }),
      Rental.countDocuments({ user: userId, status: "completed" }),
      Rental.aggregate([
        { $match: { user: userId } },
        { $group: { _id: null, total: { $sum: "$depositAmount" } } },
      ]),
    ]);

    res.json({
      success: true,
      stats: {
        activeRentals: active,
        dueSoon,
        completedRentals: completed,
        totalSpent: spentAgg[0]?.total || 0,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Manual Test Email (Dev only) ──────────────────────────────────
export const testReminderEmail = async (req, res) => {
  try {
    // ✅ Pehle renter wali rental dhoondo, na mile to owner wali bhi check karo
    const rental = await Rental.findOne({
      $or: [{ user: req.user._id }, { owner: req.user._id }],
    }).populate("user", "name email");

    if (!rental) {
      return res.status(404).json({ success: false, message: "Koi rental nahi mili — pehle ek rental banao ya kisi se rent lo" });
    }

    if (!rental.user?.email) {
      return res.status(400).json({ success: false, message: "Rental ke user ka email nahi mila" });
    }

    await sendReminderEmail(rental.user.email, rental.user.name, rental, "3days");
    res.json({ success: true, message: `Test email bheja gaya! → ${rental.user.email}` });
  } catch (err) {
    console.error("Test email error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};