"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { cartItems, clearCart } = useCart();
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(function () {
    async function getUser() {
      const response = await supabase.auth.getUser();
      const user = response.data.user;

      setUser(user);
    }

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(function (event, session) {
      setUser(session?.user ?? null);
    });

    return function () {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    clearCart();
    setUser(null);
    router.push("/products");
  }

  const totalQuantity = cartItems.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  const navLink =
    "text-xs uppercase tracking-[0.2em] text-stone-600 transition-colors hover:text-[#8D7B68]";

  return (
    <nav className="h-24 border-b border-[#E5E1DC] bg-white">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center h-full">
        <Link href="/" className="flex items-center">
          <img
            src="/logo/logominishop.svg"
            alt="Mini Shop"
            className="h-10 w-auto"
          />
        </Link>

        <div className="flex gap-6">
          <Link href="/products" className={navLink}>
            Products
          </Link>

          <Link href="/cart" className={navLink}>
            Cart {totalQuantity > 0 && `(${totalQuantity})`}
          </Link>

          <Link href="/wishlist" className={navLink}>
            Wishlist
          </Link>

          {user ? (
            <button onClick={handleLogout} className={navLink}>
              Logout
            </button>
          ) : (
            <Link href="/login" className={navLink}>
              Login
            </Link>
          )}

          <Link href="/profile" className={navLink}>
            Profile
          </Link>
        </div>
      </div>
    </nav>
  );
}
