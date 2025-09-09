// src/pages/Orders.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role"); // 👈 save this at login/signup

       
        

        setIsAdmin(true);

        const res = await axios.get("http://localhost:3000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setOrders(res.data);
      } catch (err) {
        console.error("❌ Failed to fetch orders:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  if (loading) return <p className="p-6">Loading orders...</p>;
  if (!isAdmin) return null; // avoid rendering

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">📦 All Orders (Admin Only)</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="border rounded-lg p-4 shadow-sm bg-white">
              {/* User Info */}
              <p className="font-semibold">👤 {order.user?.name || "Unknown"}</p>
              <p className="text-gray-600">✉️ {order.user?.email || "N/A"}</p>

              {/* Order Info */}
              <p className="mt-2 font-semibold">Order ID: {order._id}</p>
              <p className="text-gray-600">
                Date: {new Date(order.createdAt).toLocaleString()}
              </p>
              <p className="text-gray-800 font-semibold">Total: ₹{order.totalPrice}</p>

              {/* Items */}
              <h3 className="mt-3 font-semibold">Items:</h3>
              <ul className="list-disc ml-6">
                {order.items.map((item, i) => (
                  <li key={i}>
                    {item.product?.name || "Deleted Product"} × {item.quantity} – ₹
                    {item.price}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;

