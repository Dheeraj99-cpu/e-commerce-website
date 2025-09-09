const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name:       { type: String, required: true },
    email:      { type: String, required: true, unique: true },
    password:   { type: String, required: true },
    otp:        { type: String },
    otpExpiry:  { type: Date },
    isVerified: { type: Boolean, default: false },

    // 👇 role field for user/admin management
    role: { 
      type: String, 
      enum: ["user", "admin"], 
      default: "user" 
    },
  },
  {
    timestamps: true // ✅ adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model("User", userSchema);

