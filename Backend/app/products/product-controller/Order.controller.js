const Order = require("../product-model/Order.model");

// 👉 Create new order
exports.createOrder = async (req, res) => {
  try {
    const { items, totalQuantity, totalPrice } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = new Order({
      user: req.user._id, // ✅ from auth middleware
      items,
      totalQuantity,
      totalPrice,
    });

    await order.save();
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 👉 Get all orders for logged-in user
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Admin: Get all orders
// Controller: get all orders with aggregation
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.aggregate([
      // Join with users collection
      {
        $lookup: {
          from: "users",              // collection name in MongoDB
          localField: "user",         // field in Order
          foreignField: "_id",        // field in User
          as: "userData"
        }
      },
      { $unwind: "$userData" }, // since each order has 1 user

      // Join with products collection for each item
      {
        $lookup: {
          from: "products",
          localField: "items.product", // array of product IDs
          foreignField: "_id",
          as: "productData"
        }
      },
      // Reshape output
      {
        $project: {
          _id: 1,
          totalPrice: 1,
          createdAt: 1,
          "user._id": "$userData._id",
          "user.name": "$userData.name",
          "user.email": "$userData.email",
          items: {
            $map: {
              input: "$items",
              as: "item",
              in: {
                quantity: "$$item.quantity",
                price: "$$item.price",
                product: {
                  $arrayElemAt: [
                    {
                      $filter: {
                        input: "$productData",
                        as: "p",
                        cond: { $eq: ["$$p._id", "$$item.product"] }
                      }
                    },
                    0
                  ]
                }
              }
            }
          }
        }
      }
    ]);

    res.json(orders);
  } catch (err) {
    console.error("Get all orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get total number of orders (admin only)
exports.getOrderCount = async (req, res) => {
  try {
    const count = await Order.countDocuments();
    res.status(200).json({ count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching order count", error: err.message });
  }
};