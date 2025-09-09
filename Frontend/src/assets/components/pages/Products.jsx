// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // ✅ Protect route (only admin can access)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(user);
    if (parsedUser.role !== "admin") {
      navigate("/"); // redirect non-admin users
    }
  }, [navigate]);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/products", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Cache-Control": "no-cache",
        },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const handleAddProduct = () => {
    navigate("/add-products");
  };

  const handleEditProduct = (id) => {
    navigate(`/edit-product/${id}`);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded-lg shadow-md"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold">Products</h1>
        </div>
        <button
          onClick={handleAddProduct}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md"
        >
          + Add Product
        </button>
      </div>

      {/* Product List */}
      <div className="flex flex-col gap-4">
        {products.length > 0 ? (
          products.map((p) => (
            <div
              key={p._id}
              className="flex items-center border rounded-lg p-4 shadow-sm"
            >
              {/* Column 1: Name */}
              <div className="flex-1 text-center">
                <h2 className="text-lg font-semibold">{p.name}</h2>
              </div>

              {/* Column 2: Description + Price */}
              <div className="flex-1 flex justify-around items-center gap-6 text-center">
                <p className="text-sm text-gray-600">{p.description}</p>
                <p className="font-bold">₹{p.price}</p>
              </div>

              {/* Column 3: Actions */}
              <div className="flex-1 flex justify-center gap-2">
                <button
                  onClick={() => handleEditProduct(p._id)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No products found</p>
        )}
      </div>
    </div>
  );
};

export default Products;
