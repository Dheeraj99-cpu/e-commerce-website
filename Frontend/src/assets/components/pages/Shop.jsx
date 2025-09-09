// src/pages/Shop.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../Cart/cartSlice";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(""); // ✅ alert state
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setAlert(`${product.name} added to cart ✅`);

    // auto-hide alert after 2 sec
    setTimeout(() => setAlert(""), 2000);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-20">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        🛍️ Shop
      </h1>

      {/* ✅ Alert Box */}
      {alert && (
        <div className="fixed top-20 right-6 bg-green-500 text-white px-4 py-2 rounded shadow-lg animate-bounce">
          {alert}
        </div>
      )}

      {products.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No products available</p>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white shadow-lg rounded-2xl overflow-hidden transform hover:scale-105 transition duration-300"
            >
              {/* Product Image */}
              <img
                src={
                  product.image
                    ? `http://localhost:3000${product.image}`
                    : "https://via.placeholder.com/300"
                }
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              {/* Product Info */}
              <div className="p-5 flex flex-col justify-between h-40">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 line-clamp-1">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <p className="text-blue-600 font-bold text-lg">
                    ₹{product.price}
                  </p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm shadow-md transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;

