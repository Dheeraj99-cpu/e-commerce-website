// src/components/NavbarWrapper.jsx
import React from "react";
import Navbar from "./Navbar"; // your existing navbar component
import { useLocation } from "react-router-dom";

const NavbarWrapper = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  // Hide navbar if admin OR if current route is admin pages
  if (user?.role === "admin" || location.pathname.startsWith("/admin")) {
    return null;
  }

  return <Navbar />;
};

export default NavbarWrapper;
