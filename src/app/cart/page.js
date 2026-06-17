"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const { cartItems, isCartLoaded, removeFromCart, updateQuantity, clearCart } =
    useCart();

  const router = useRouter();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.shop_price * item.quantity,
    0,
  );

  useEffect(function () {
    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (error) {
        setUser(null);
      } else {
        setUser(data.user);
      }

      setAuthChecked(true);
    }

    checkUser();
  }, []);

  useEffect(
    function () {
      if (authChecked && !user) {
        router.push("/login");
      }
    },
    [authChecked, user, router],
  );

  if (!authChecked) {
    return (
      <p className="text-center text-stone-600 py-20">Preparing checkout...</p>
    );
  }

  async function handleCheckout() {
    setIsCheckingOut(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    localStorage.setItem("pendingOrder", JSON.stringify(cartItems));

    router.push("/checkout/payment");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Checkout
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">Your Cart</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Review your selected pieces before continuing to checkout.
        </p>
      </section>

      {!isCartLoaded ? (
        <p className="text-center text-stone-600 py-16">Loading cart...</p>
      ) : cartItems.length === 0 ? (
        <div className="bg-white border border-[#E5E1DC] rounded-xl p-10 text-center">
          <p className="text-stone-600 mb-6">Your cart is empty.</p>

          <button
            onClick={() => router.push("/products")}
            className="bg-[#8D7B68] text-white px-6 py-3 transition hover:bg-[#766452]"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.shop_id}
                className="bg-white border border-[#E5E1DC] rounded-xl p-5 flex flex-col sm:flex-row gap-5"
              >
                <img
                  src={item.shop_image_url}
                  alt={item.shop_name}
                  className="w-full sm:w-28 h-40 sm:h-28 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h2 className="font-medium text-lg text-[#1A1A1A]">
                    {item.shop_name}
                  </h2>

                  <p className="mt-2 text-[#8D7B68] font-semibold">
                    ${item.shop_price}
                  </p>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => updateQuantity(item.shop_id, -1)}
                      className="w-9 h-9 border border-[#E5E1DC] rounded-full hover:border-[#B7A89A] transition"
                    >
                      -
                    </button>

                    <span className="text-sm text-stone-700">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.shop_id, 1)}
                      className="w-9 h-9 border border-[#E5E1DC] rounded-full hover:border-[#B7A89A] transition"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.shop_id)}
                    className="mt-4 text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="bg-white border border-[#E5E1DC] rounded-xl p-6 h-fit">
            <h2 className="text-2xl font-light mb-6">Order Summary</h2>

            <div className="flex justify-between text-stone-600 mb-4">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-stone-600 mb-6">
              <span>Shipping</span>
              <span>Calculated later</span>
            </div>

            <div className="border-t border-[#E5E1DC] pt-6 flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span className="text-[#8D7B68]">${totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="
                mt-8
                w-full
                bg-[#8D7B68]
                text-white
                px-6
                py-3
                transition
                hover:bg-[#766452]
                disabled:bg-stone-300
                disabled:cursor-not-allowed
              "
            >
              {isCheckingOut ? "Preparing..." : "Continue to Checkout"}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
