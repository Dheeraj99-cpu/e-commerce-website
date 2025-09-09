// src/pages/admin/AddProduct.jsx
import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null); // for image preview

  // ✅ Protect route: only admin can access
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!token || !user || user.role !== "admin") {
      navigate("/login");
    }
  }, [navigate]);

  const initialValues = {
    name: "",
    price: "",
    description: "",
    category: "",
    stock: "",
    image: null, // file
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Product name is required"),
    price: Yup.number()
      .required("Price is required")
      .positive("Must be positive"),
    description: Yup.string().required("Description is required"),
    category: Yup.string().required("Category is required"),
    stock: Yup.number()
      .required("Stock is required")
      .min(0, "Cannot be negative"),
    image: Yup.mixed().required("Image is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const token = localStorage.getItem("token");

      // Prepare FormData
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("price", values.price);
      formData.append("description", values.description);
      formData.append("category", values.category);
      formData.append("stock", values.stock);
      formData.append("image", values.image);

      await axios.post("http://localhost:3000/api/products/add", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Product added successfully!");
      resetForm();
      setPreview(null);
      navigate("/admin");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to add product");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">➕ Add New Product</h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue }) => (
            <Form className="space-y-4">
              {/* Product Name */}
              <div>
                <label className="block font-medium">Product Name</label>
                <Field
                  name="name"
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block font-medium">Price</label>
                <Field
                  name="price"
                  type="number"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
                <ErrorMessage
                  name="price"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block font-medium">Stock</label>
                <Field
                  name="stock"
                  type="number"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
                <ErrorMessage
                  name="stock"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block font-medium">Category</label>
                <Field
                  name="category"
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
                <ErrorMessage
                  name="category"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block font-medium">Description</label>
                <Field
                  as="textarea"
                  name="description"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block font-medium">Product Image</label>
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.currentTarget.files[0];
                    setFieldValue("image", file);
                    if (file) {
                      setPreview(URL.createObjectURL(file));
                    }
                  }}
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
                <ErrorMessage
                  name="image"
                  component="div"
                  className="text-red-500 text-sm"
                />
                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    className="mt-4 rounded-lg shadow w-full h-48 object-cover"
                  />
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Add Product
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddProduct;

