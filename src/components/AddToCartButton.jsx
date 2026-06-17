"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="
        w-full
        bg-[#8D7B68]
        text-white
        px-6
        py-3
        transition
        hover:bg-[#766452]
      "
    >
      Add to Cart
    </button>
  );
}
