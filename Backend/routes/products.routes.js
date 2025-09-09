// routes/product.routes.js
const express = require("express");
const router = express.Router();
const productController = require("../app/products/product-controller/product.controller");
const { authMiddleware, verifyAdmin } = require("../middleware/auth.middleware");

// If you're using multer for image uploads
const multer = require("multer");
const path = require("path");

// ===== Multer Config =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder to store images
  },
  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "-" + file.originalname.replace(/\s+/g, "_")
    );
  },
});

const upload = multer({ storage });

// ===== Product Routes =====

// ✅ Only Admins can add products
router.post(
  "/add",
  authMiddleware,
  verifyAdmin,
  upload.single("image"),
  productController.createProduct
);

// ✅ Anyone can view all products
router.get("/", productController.getProducts);

// ✅ Anyone can view a single product
router.get("/:id", productController.getProductById);

// ✅ Only Admins can update product
router.put(
  "/:id",
  authMiddleware,
  verifyAdmin,
  upload.single("image"),
  productController.updateProduct
);

// ✅ Only Admins can delete product
router.delete(
  "/:id",
  authMiddleware,
  verifyAdmin,
  productController.deleteProduct
);

module.exports = router;

