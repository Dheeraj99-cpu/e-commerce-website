// routes/admin.routes.js
const express = require("express");
const router = express.Router();

// Controllers
const { makeAdmin, getAllUsers } = require("../app/user/user-controller/admin.controller");
const { getUserCount } = require("../app/user/user-controller/user.controller");
const { getProductCount } = require("../app/products/product-controller/product.controller");
const { getAllOrders } = require("../app/products/product-controller/Order.controller");
const { getDashboardStats } = require("../app/user/user-controller/admin.controller"); // ✅ New Dashboard Controller

// Middlewares
const { authMiddleware, verifyAdmin } = require("../middleware/auth.middleware");

// ===== PROMOTE USER TO ADMIN =====
// 🔒 Only admins should be able to promote others
router.put("/promote/:id", authMiddleware, verifyAdmin, makeAdmin);

// ===== DASHBOARD STATS =====
// ✅ Admin: Get all users
router.get("/users", authMiddleware, verifyAdmin, getAllUsers);

// ✅ Admin: Count of users
router.get("/users/count", authMiddleware, verifyAdmin, getUserCount);

// ✅ Admin: Count of products
router.get("/products/count", authMiddleware, verifyAdmin, getProductCount);

// ✅ Admin: Get all orders
router.get("/orders", authMiddleware, verifyAdmin, getAllOrders);

// ✅ Admin: Dashboard aggregation stats
router.get("/dashboard", authMiddleware, verifyAdmin, getDashboardStats); // 🔹 New endpoint

module.exports = router;

