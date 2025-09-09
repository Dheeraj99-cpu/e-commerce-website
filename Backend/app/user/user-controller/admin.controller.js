const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../user-model/user.model");
const Order = require("../../products/product-model/Order.model");
const Product = require("../../products/product-model/product.model");

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";

// ===== PROMOTE USER TO ADMIN =====
exports.makeAdmin = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User promoted to admin", user });
  } catch (error) {
    console.error("Make admin error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== GET ALL USERS =====
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== AGGREGATION: Total Users =====
exports.getUserCount = async (req, res) => {
  try {
    const result = await User.aggregate([{ $count: "totalUsers" }]);
    res.json(result[0] || { totalUsers: 0 });
  } catch (err) {
    console.error("Error counting users:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== AGGREGATION: Total Products =====
exports.getProductCount = async (req, res) => {
  try {
    const result = await Product.aggregate([{ $count: "totalProducts" }]);
    res.json(result[0] || { totalProducts: 0 });
  } catch (err) {
    console.error("Error counting products:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== AGGREGATION: Total Orders =====
exports.getOrderCount = async (req, res) => {
  try {
    const result = await Order.aggregate([{ $count: "totalOrders" }]);
    res.json(result[0] || { totalOrders: 0 });
  } catch (err) {
    console.error("Error counting orders:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== AGGREGATION: Users by Role =====
exports.getUsersByRole = async (req, res) => {
  try {
    const result = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);
    res.json(result);
  } catch (err) {
    console.error("Error aggregating users by role:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== AGGREGATION: Total Revenue =====
const getTotalRevenue = async () => {
  const result = await Order.aggregate([
    { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } },
  ]);
  return result[0]?.totalRevenue || 0;
};

// ===== AGGREGATION: Top 5 Products =====
const getTopProducts = async () => {
  const result = await Order.aggregate([
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.product", // make sure this matches your schema
        quantitySold: { $sum: "$items.quantity" },
      },
    },
    { $sort: { quantitySold: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "productInfo",
      },
    },
    { $unwind: "$productInfo" },
    {
      $project: {
        _id: 0,
        name: "$productInfo.name",
        quantitySold: 1,
      },
    },
  ]);

  return result;
};


// ===== DASHBOARD STATS =====
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsersResult = await User.aggregate([{ $count: "totalUsers" }]);
    const totalUsers = totalUsersResult[0]?.totalUsers || 0;

    const totalOrdersResult = await Order.aggregate([{ $count: "totalOrders" }]);
    const totalOrders = totalOrdersResult[0]?.totalOrders || 0;

    const totalProductsResult = await Product.aggregate([{ $count: "totalProducts" }]);
    const totalProducts = totalProductsResult[0]?.totalProducts || 0;

    const totalRevenue = await getTotalRevenue();

    const usersByRole = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);

    const topProducts = await getTopProducts();

    res.json({
      totalUsers,
      totalOrders,
      totalProducts,
      totalRevenue,
      usersByRole,
      topProducts,
    });
  } catch (err) {
    console.error("Error fetching dashboard stats:", err);
    res.status(500).json({ message: "Server error" });
  }
};

