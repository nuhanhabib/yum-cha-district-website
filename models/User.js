import mongoose from "mongoose";

const SavedTableSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 60 },
    guests: { type: Number, min: 1, max: 20, default: 2 },
    branch: { type: String, default: "gulshan" },
    lines: [{ slug: String, qty: { type: Number, min: 1, max: 50 }, _id: false }],
    total: Number,
  },
  { timestamps: true }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    phone: { type: String, trim: true, default: "" },
    favoriteBranch: { type: String, default: "gulshan" },
    favorites: [{ type: String }], // menu slugs
    savedTables: [SavedTableSchema],
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    lastLoginAt: Date,
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
