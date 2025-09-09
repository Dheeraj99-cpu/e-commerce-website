// src/pages/Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  decreaseQuantity,
  addToCart,
  clearCart,
} from "../Cart/cartSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Cart = () => {
  const { cartItems, totalQuantity, totalPrice } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 👉 Handle Order Now
  const handleOrderNow = async () => {
    try {
      const token = localStorage.getItem("token"); 

      // 🚫 Block if not logged in
      if (!token) {
        alert("⚠️ Please login first to place an order.");
        navigate("/login");
        return;
      }

      // ✅ Transform cartItems to match Order schema
      const orderData = {
        items: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalQuantity,
        totalPrice,
      };

      const res = await axios.post(
        "http://localhost:3000/api/orders/",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Order placed successfully!");
      dispatch(clearCart());
      navigate("/orders"); // better: redirect to order history
    } catch (err) {
      console.error("❌ Order failed:", err.response?.data || err.message);
      alert("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between border-b pb-3"
            >
              {/* Product Image */}
              <img
                src={
                  item.image?.startsWith("http")
                    ? item.image
                    : `http://localhost:3000${item.image}`
                }
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />

              {/* Product Info */}
              <div className="flex-1 px-4">
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600">₹{item.price}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(decreaseQuantity(item._id))}
                  disabled={item.quantity <= 1}
                  className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeFromCart(item._id))}
                className="ml-4 px-3 py-1 bg-red-500 text-white rounded "
              >
                Remove
              </button>
            </div>
          ))}

          {/* Cart Summary */}
          <div className="mt-6 font-semibold border-t pt-4 ">
            <p>Total Items: {totalQuantity}</p>
            <p>Total Price: ₹{totalPrice}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => dispatch(clearCart())}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Clear Cart
            </button>

            <button
              onClick={handleOrderNow}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

