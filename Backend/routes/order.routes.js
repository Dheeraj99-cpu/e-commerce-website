const express = require("express");
const router = express.Router();
const { createOrder, getUserOrders } = require("../app/products/product-controller/Order.controller");
const { authMiddleware } = require("../middleware/auth.middleware"); // ✅ destructure
const { getAllOrders } = require("../app/products/product-controller/Order.controller");
const { getOrderCount} = require ("../app/products/product-controller/Order.controller")
// ✅ User creates order
router.post("/", authMiddleware, createOrder);

// ✅ User fetches own orders
// router.get("/my-orders", authMiddleware, getMyOrders);

// ✅ Admin fetches all orders
router.get("/", authMiddleware, getAllOrders);
router.get("/count", authMiddleware , getOrderCount);

module.exports = router;
