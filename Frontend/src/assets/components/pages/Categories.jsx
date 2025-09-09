// src/components/Categories.jsx
import React from "react";
import { Link } from "react-router-dom";
import Electronic from "./Electronic";
import Pet from "./Pet";

const Categories = () => {
  return (
    <div className="bg-gray-50 min-h-screen">


      {/* ✅ Page Content */}
      <div className="pt-10 px-6 max-w-7xl mx-auto space-y-16">
        {/* Electronic Section */}
        
          <Electronic />
    

        {/* Pet Section */}
    
          <Pet />
    
      </div>
    </div>
  );
};

export default Categories;

