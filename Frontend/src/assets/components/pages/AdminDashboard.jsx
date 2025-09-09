// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as PieTooltip,
  ResponsiveContainer as PieResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as BarTooltip,
  ResponsiveContainer as BarResponsiveContainer,
} from "recharts";

const API_BASE_URL = "http://localhost:3000/api/admin";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Protect route (only admin allowed)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));
    if (!token || !user || user.role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  // 📡 Fetch dashboard stats
  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };
      const { data } = await axios.get(`${API_BASE_URL}/dashboard`, { headers });
      setStats(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching dashboard stats:", err.response?.data || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
    const interval = setInterval(fetchDashboardStats, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return <div className="p-6">Loading dashboard stats...</div>;
  if (!stats) return <div className="p-6">No stats available</div>;

  // Prepare data for charts
  const roleData = stats.usersByRole.map((role) => ({
    name: role._id,
    value: role.count,
  }));

  const topProductsData = stats.topProducts.map((product) => ({
    name: product.name,
    quantitySold: product.quantitySold,
  }));

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-6 ">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        <nav className="flex flex-col gap-4">
          <Link to="/admin">
            <button className="text-left hover:bg-gray-700 px-3 py-2 rounded-lg w-full">
              Dashboard
            </button>
          </Link>
          <Link to="/users">
            <button className="text-left hover:bg-gray-700 px-3 py-2 rounded-lg w-full">
              Users
            </button>
          </Link>
          <Link to="/products">
            <button className="text-left hover:bg-gray-700 px-3 py-2 rounded-lg w-full">
              Products
            </button>
          </Link>
          <Link to="/orders">
            <button className="text-left hover:bg-gray-700 px-3 py-2 rounded-lg w-full">
              Orders
            </button>
          </Link>
          <button className="text-left hover:bg-gray-700 px-3 py-2 rounded-lg w-full">
            Settings
          </button>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 hover:bg-red-600 py-2 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8  space-y-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

        {/* Dashboard Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div
            onClick={() => navigate("/users")}
            className="cursor-pointer bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-gray-700">Total Users</h2>
            <p className="text-2xl font-bold text-blue-600 mt-2">{stats.totalUsers}</p>
          </div>
          <div
            onClick={() => navigate("/products")}
            className="cursor-pointer bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-gray-700">Products</h2>
            <p className="text-2xl font-bold text-green-600 mt-2">{stats.totalProducts}</p>
          </div>
          <div
            onClick={() => navigate("/orders")}
            className="cursor-pointer bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-gray-700">Orders</h2>
            <p className="text-2xl font-bold text-purple-600 mt-2">{stats.totalOrders}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h2 className="text-lg font-semibold text-gray-700">Revenue</h2>
            <p className="text-2xl font-bold text-red-600 mt-2">
              ₹{stats.totalRevenue?.toLocaleString() || 0}
            </p>
          </div>
        </div>

        {/* Users by Role Pie Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Users by Role</h2>
          {roleData.length > 0 ? (
            <PieResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {roleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <PieTooltip />
              </PieChart>
            </PieResponsiveContainer>
          ) : (
            <p>No role data available</p>
          )}
        </div>

        {/* Top 5 Products Bar Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Top 5 Products</h2>
          {topProductsData.length > 0 ? (
            <BarResponsiveContainer width="100%" height={300}>
              <BarChart
                data={topProductsData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <BarTooltip />
                <Bar dataKey="quantitySold" fill="#00C49F" />
              </BarChart>
            </BarResponsiveContainer>
          ) : (
            <p>No top products data available</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

