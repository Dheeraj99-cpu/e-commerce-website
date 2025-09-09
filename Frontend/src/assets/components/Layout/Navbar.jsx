// src/components/Navbar.jsx
import React, { useState } from "react";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Get cart quantity from Redux
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-green-700">ShopEase</div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
          <li><Link to="/home" className="hover:text-green-600">Home</Link></li>
          <li><Link to="/shop" className="hover:text-green-600">Shop</Link></li>
          <li><Link to="/categories" className="hover:text-green-600">Categories</Link></li>
          <li><Link to="/about" className="hover:text-green-600">About</Link></li>
          <li><Link to="/contact" className="hover:text-green-600">Contact</Link></li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center space-x-4 relative">
          {/* Cart Icon with Quantity */}
          <Link to="/cart" className="relative">
            <ShoppingCart className="w-6 h-6 cursor-pointer hover:text-green-600" />
            {cartQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartQuantity}
              </span>
            )}
          </Link>

          <Link to="/signup">
            <User className="w-6 h-6 cursor-pointer hover:text-green-600" />
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col space-y-4 p-4 font-medium text-gray-700">
            <li><Link to="/home" className="hover:text-green-600">Home</Link></li>
            <li><Link to="/shop" className="hover:text-green-600">Shop</Link></li>
            <li><Link to="/categories" className="hover:text-green-600">Categories</Link></li>
            <li><Link to="/about" className="hover:text-green-600">About</Link></li>
            <li><Link to="/contact" className="hover:text-green-600">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

