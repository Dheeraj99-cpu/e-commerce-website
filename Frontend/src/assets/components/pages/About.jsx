// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-gray-600 leading-relaxed mb-4">
          Welcome to <span className="font-semibold">ShopEase</span>, your
          trusted online shopping destination. Our mission is to provide quality
          products at the best prices, with a smooth and enjoyable shopping
          experience.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          We are passionate about delivering excellence, from carefully curated
          products to reliable customer support. Whether you're here for fashion,
          electronics, or home essentials, we aim to be your go-to store.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Thank you for choosing us and being part of our growing community. 💙
        </p>
      </div>
    </div>
  );
};

export default About;
