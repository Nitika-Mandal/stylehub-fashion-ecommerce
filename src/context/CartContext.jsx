import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("stylehub_cart");
      return savedCart && savedCart !== "undefined" ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("CartContext parsing error:", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("stylehub_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, size, color, quantity = 1) => {
    setCartItems((prevItems) => {
      // Find if item with same ID, size, and color already exists in cart
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        // Quantity update
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        return updatedItems;
      }

      // Add as new item
      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.price,
          image: product.image,
          selectedSize: size,
          selectedColor: color,
          quantity: quantity,
          maxStock: product.stock
        }
      ];
    });
  };

  const removeFromCart = (id, size, color) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(item.id === id && item.selectedSize === size && item.selectedColor === color)
      )
    );
  };

  const updateQuantity = (id, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, size, color);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.selectedSize === size && item.selectedColor === color
          ? { ...item, quantity: Math.min(quantity, item.maxStock) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Calculations
  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingCost = cartSubtotal > 10000 || cartSubtotal === 0 ? 0 : 1000;
  const taxRate = 0.08; // 8% tax
  const taxCost = cartSubtotal * taxRate;
  const cartTotal = cartSubtotal + shippingCost + taxCost;
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal: parseFloat(cartSubtotal.toFixed(2)),
        shippingCost: parseFloat(shippingCost.toFixed(2)),
        taxCost: parseFloat(taxCost.toFixed(2)),
        cartTotal: parseFloat(cartTotal.toFixed(2)),
        totalItemsCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
