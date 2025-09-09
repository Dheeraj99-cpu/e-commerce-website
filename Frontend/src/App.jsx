import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarWrapper from "./assets/components/Layout/NavbarWrapper";
import Signup from "./assets/components/pages/Signup & Login/Signup";
import Login from "./assets/components/pages/Signup & Login/Login";
import AdminDashboard from "./assets/components/pages/AdminDashboard";
import UserDashboard from "./assets/components/pages/UserDashboard.jsx";
import ForgotPassword from "./assets/components/pages/Signup & Login/ForgotPassword.jsx";
import AddProducts from "./assets/components/pages/AddProducts.jsx";
import Shop from "./assets/components/pages/Shop.jsx";
import Cart from "./assets/components/Cart/Cart.jsx";
import Products from "./assets/components/pages/Products.jsx";
import UsersList from "./assets/components/pages/Users.jsx";
import Footer from "./assets/components/Layout/Footer.jsx";
import ContactUs from "./assets/components/pages/ContactUs.jsx";
import About from "./assets/components/pages/About.jsx";
import Categories from "./assets/components/pages/Categories.jsx";
import Pet from "./assets/components/pages/Pet.jsx";
import Electronic from "./assets/components/pages/Electronic.jsx";
import EditProduct from "./assets/components/pages/EditProduct.jsx";
import Home from "./assets/components/pages/Home.jsx";
import Orders from "./assets/components/pages/Orders.jsx";

const App = () => {
  return (
    <Router>
      {/* ✅ Navbar only shows for users, not admins */}
      <NavbarWrapper />

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/add-products" element={<AddProducts />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={<Products />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
      </Routes>

      <Footer />
    </Router>
  );
};

export default App;

