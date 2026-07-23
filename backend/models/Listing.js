import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, default: 0 },
    originalPrice: { type: Number, default: 0 },
    category: { type: String, default: "Other" },
    subcategory: { type: String, default: "" },
    tags: [String],
    condition: {
      type: String,
      // ✅ Frontend ke values se match kiya
      enum: ["new", "like_new", "good", "fair", "poor"],
      default: "good",
    },
    location: { type: String, default: "" },
    // ✅ type field add kiya
    type: {
      type: String,
      enum: ["sell", "exchange", "rent", "bundle", "notes"],
      default: "sell",
    },
    exchangeFor: { type: String, default: "" },
    rentalPeriod: { type: String, default: "Week" },
    images: [{ type: String }],
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Listing", listingSchema);