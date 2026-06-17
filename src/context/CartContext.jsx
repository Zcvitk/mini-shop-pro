"use client";
import toast from "react-hot-toast";
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");

    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch {
        setCartItems([]);
      }
    }

    setIsCartLoaded(true);
  }, []);

  useEffect(() => {
    if (isCartLoaded) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems, isCartLoaded]);

  function addToCart(product) {
    if (product.shop_stock <= 0) {
      toast.error("This product is out of stock");
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.shop_id === product.shop_id,
      );

      if (existingItem) {
        if (existingItem.quantity >= product.shop_stock) {
          toast.error("No more stock available");
          return currentItems;
        }

        return currentItems.map((item) =>
          item.shop_id === product.shop_id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
    toast.success("Added to cart.");
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.shop_id !== productId),
    );
  }

  function updateQuantity(productId, amount) {
    setCartItems(function (currentItems) {
      return currentItems
        .map(function (item) {
          if (item.shop_id === productId) {
            const newQuantity = item.quantity + amount;

            if (newQuantity > item.shop_stock) {
              return item;
            }
            return {
              ...item,
              quantity: newQuantity,
            };
          }

          return item;
        })
        .filter(function (item) {
          return item.quantity > 0;
        });
    });
  }

  function clearCart() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        isCartLoaded,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
