import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    avatar: { type: String, default: "" },
    college: { type: String, default: "" },
    branch: { type: String, default: "" },
    year: { type: String, default: "" },
    semester: { type: Number },
    examUpcoming: { type: Boolean, default: false },
    department: { type: String, default: "" },
    isGoogleUser: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    phone: { type: String, default: "" },
    profileImage: { type: String, default: "" },
    bio: { type: String, default: "" },

    // ✅ Liked aur Saved listings store karne ke liye
    liked: [{ type: mongoose.Schema.Types.ObjectId, ref: "Listing" }],
    saved: [{ type: mongoose.Schema.Types.ObjectId, ref: "Listing" }],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);