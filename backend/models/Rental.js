// import mongoose from "mongoose";

// const rentalSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     product: {
//       name: { type: String, required: true },
//       category: { type: String, required: true },
//       image: { type: String },
//     },
//     status: {
//       type: String,
//       enum: ["booked", "approved", "picked_up", "active", "returning", "completed", "overdue", "cancelled"],
//       default: "booked",
//     },
//     startDate: { type: Date, required: true },
//     endDate: { type: Date, required: true },
//     dailyRate: { type: Number, required: true },
//     depositAmount: { type: Number, required: true },
//     lateFeePerDay: { type: Number, default: 50 },

//     // Extension requests
//     extensionRequests: [
//       {
//         requestedDays: Number,
//         extraCharge: Number,
//         newEndDate: Date,
//         status: {
//           type: String,
//           enum: ["pending", "approved", "rejected"],
//           default: "pending",
//         },
//         requestedAt: { type: Date, default: Date.now },
//       },
//     ],

//     // Reminder tracking — taaki baar baar mail na jaye
//     remindersSent: {
//       threeDays: { type: Boolean, default: false },
//       oneDay: { type: Boolean, default: false },
//       sameDay: { type: Boolean, default: false },
//       overdue: { type: Boolean, default: false },
//     },

//     returnedAt: { type: Date },
//     notes: { type: String },
//   },
//   { timestamps: true }
// );

// // Virtual: kya rental overdue hai?
// rentalSchema.virtual("isOverdue").get(function () {
//   return this.status === "active" && new Date() > this.endDate;
// });

// // Virtual: kitne din bacha hai
// rentalSchema.virtual("daysLeft").get(function () {
//   const diff = this.endDate - new Date();
//   return Math.ceil(diff / (1000 * 60 * 60 * 24));
// });

// export default mongoose.model("Rental", rentalSchema);



import mongoose from "mongoose";

const rentalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // jisne rent kiya
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // jiski listing thi (seller)
    },
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true, // ✅ asli listing se link
    },
    product: {
      name: { type: String, required: true },
      category: { type: String, default: "Other" },
      image: { type: String },
    },
    status: {
      type: String,
      enum: ["booked", "approved", "picked_up", "active", "returning", "completed", "overdue", "cancelled"],
      default: "booked",
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    dailyRate: { type: Number, required: true },
    depositAmount: { type: Number, default: 0 },
    lateFeePerDay: { type: Number, default: 50 },

    extensionRequests: [
      {
        requestedDays: Number,
        extraCharge: Number,
        newEndDate: Date,
        status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
        requestedAt: { type: Date, default: Date.now },
      },
    ],

    remindersSent: {
      threeDays: { type: Boolean, default: false },
      oneDay: { type: Boolean, default: false },
      sameDay: { type: Boolean, default: false },
      overdue: { type: Boolean, default: false },
    },

    returnedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

rentalSchema.virtual("isOverdue").get(function () {
  return ["active", "picked_up"].includes(this.status) && new Date() > this.endDate;
});

rentalSchema.virtual("daysLeft").get(function () {
  const diff = this.endDate - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

rentalSchema.set("toJSON", { virtuals: true });
rentalSchema.set("toObject", { virtuals: true });

export default mongoose.model("Rental", rentalSchema);