// src/Cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Safe load from localStorage
const storedCart = JSON.parse(localStorage.getItem("cart")) || {};
const initialState = {
  cartItems: Array.isArray(storedCart.cartItems) ? storedCart.cartItems : [],
  totalQuantity: storedCart.totalQuantity || 0,
  totalPrice: storedCart.totalPrice || 0,
};

const saveCart = (state) => {
  localStorage.setItem("cart", JSON.stringify(state));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cartItems.find((i) => i._id === item._id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }

      state.totalQuantity += 1;
      state.totalPrice += item.price;

      saveCart(state);
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const existing = state.cartItems.find((i) => i._id === id);

      if (existing) {
        state.totalQuantity -= existing.quantity;
        state.totalPrice -= existing.price * existing.quantity;
        state.cartItems = state.cartItems.filter((i) => i._id !== id);
      }

      saveCart(state);
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existing = state.cartItems.find((i) => i._id === id);

      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
        state.totalQuantity -= 1;
        state.totalPrice -= existing.price;
      } else if (existing && existing.quantity === 1) {
        state.cartItems = state.cartItems.filter((i) => i._id !== id);
        state.totalQuantity -= 1;
        state.totalPrice -= existing.price;
      }

      saveCart(state);
    },

    clearCart: (state) => {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      localStorage.removeItem("cart");
    },
  },
});

export const { addToCart, removeFromCart, decreaseQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;

