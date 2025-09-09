// src/pages/Pet.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Pet = () => {
  const [petProducts, setPetProducts] = useState([]);

  useEffect(() => {
    const fetchPetProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/products");
        const products = res.data;

        // ✅ Filter only pet category (case-insensitive)
        const pets = products.filter(
          (p) => p.category?.toLowerCase() === "pet"
        );

        setPetProducts(pets);
      } catch (error) {
        console.error("Error fetching pet products:", error);
      }
    };

    fetchPetProducts();
  }, []);

  return (
    <div className="p-6 pt-20">
      <h2 className="text-3xl font-bold mb-6">🐾 Pet Supplies</h2>

      {petProducts.length === 0 ? (
        <p className="text-gray-600">No pet products available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {petProducts.map((product) => (
            <div
              key={product._id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={
                  product.image.startsWith("http")
                    ? product.image
                    : `http://localhost:3000${product.image}`
                }
                alt={product.name}
                className="w-full h-40 object-cover rounded"
              />
              <h3 className="text-lg font-semibold mt-3">{product.name}</h3>
              <p className="text-gray-600">{product.description}</p>
              <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
              <p className="text-sm text-gray-500">Stock: {product.stock}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Pet;
