// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="pt-24">
      {/* Hero Banner */}
      <section className="bg-green-600 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ShopEase!</h1>
        <p className="text-lg md:text-xl mb-6">
          Amazing deals on electronics, pet supplies, and more!
        </p>
        <Link
          to="/shop"
          className="bg-white text-green-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition"
        >
          Shop Now
        </Link>
      </section>

      {/* Discount Banners */}
      <section className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Banner 1 */}
        <div className="bg-yellow-400 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-2">Pet Supplies Sale</h2>
          <p className="mb-4">Up to 30% off on all pet products!</p>
          <Link
            to="/shop?category=Pet Supplies"
            className="bg-white text-yellow-500 font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition"
          >
            Shop Pets
          </Link>
        </div>

        {/* Banner 2 */}
        <div className="bg-blue-400 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-2">Electronics Discount</h2>
          <p className="mb-4">Flat 20% off on selected gadgets!</p>
          <Link
            to="/shop?category=Electronics"
            className="bg-white text-blue-500 font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition"
          >
            Shop Electronics
          </Link>
        </div>

        {/* Banner 3 */}
        <div className="bg-red-400 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-2">Seasonal Offers</h2>
          <p className="mb-4">Up to 50% off storewide!</p>
          <Link
            to="/shop"
            className="bg-white text-red-500 font-semibold px-4 py-2 rounded-full hover:bg-gray-100 transition"
          >
            Explore Deals
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

