import React, { createContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart_v1", JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (p) => p.id === product.id || p._id === product._id
      );
      const idKey = product.id ?? product._id;
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx].quantity = (updated[idx].quantity || 1) + quantity;
        updated[idx].total = updated[idx].price * updated[idx].quantity;
        return updated;
      }
      const item = {
        ...product,
        id: idKey,
        quantity,
        total: product.price * quantity,
      };
      return [...prev, item];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) =>
      prev.filter((p) => p.id !== productId && p._id !== productId)
    );
  };

  const updateCartQuantity = (productId, change) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId || item._id === productId
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change),
              total: item.price * Math.max(1, item.quantity + change),
            }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartItemsCount = cart.reduce((sum, it) => sum + (it.quantity || 0), 0);
  const cartTotal = cart.reduce(
    (sum, it) => sum + (it.total || it.price * (it.quantity || 1)),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartItemsCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
