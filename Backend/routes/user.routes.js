
// routes/auth.routes.js
const express = require("express");
const {
  signup,
  login,
  verifyOtp,
  resendOtp,
  changePassword,
  forgotPassword,
  resetPassword,
  contactForm,
} = require("../app/user/user-controller/user.controller"); // ✅ keep single controller path

const {authMiddleware} = require("../middleware/auth.middleware");
// const userController = require("../app/user/user-controller/user.controller");


const router = express.Router();

// ===== ALL AUTH ROUTES =====
router.post("/signup", signup);
router.post("/login", login);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/change-password", authMiddleware, changePassword);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
// Contact route
router.post("/contact", contactForm);

module.exports = router;

