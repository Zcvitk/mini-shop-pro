"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import toast from "react-hot-toast";

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(function () {
    async function fetchWishlist() {
      const { data, error } = await supabase
        .from("shop_wishlist")
        .select(`*, shop_products (*)`);

      if (error) {
        toast.error("Error loading wishlist.");
      } else {
        setWishlistItems(data);
      }

      setIsLoading(false);
    }

    fetchWishlist();
  }, []);

  if (isLoading) {
    return (
      <p className="text-center text-stone-600 py-20">Loading wishlist...</p>
    );
  }

  async function removeFromWishlist(wishlistId) {
    const { error } = await supabase
      .from("shop_wishlist")
      .delete()
      .eq("shop_wishlist_id", wishlistId);

    if (error) {
      toast.error("Error removing from wishlist.");
      return;
    }

    setWishlistItems(function (currentItems) {
      return currentItems.filter(
        (item) => item.shop_wishlist_id !== wishlistId,
      );
    });

    toast.success("Removed from wishlist.");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Saved Items
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">My Wishlist</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Keep track of your favorite pieces and return to them anytime.
        </p>
      </section>

      <div className="flex justify-end mb-8">
        <BackButton className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition" />
      </div>

      {wishlistItems.length === 0 ? (
        <div className="bg-white border border-[#E5E1DC] rounded-xl p-10 text-center">
          <p className="text-stone-600 mb-6">Your wishlist is empty.</p>

          <Link
            href="/products"
            className="inline-block bg-[#8D7B68] text-white px-6 py-3 transition hover:bg-[#766452]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.shop_wishlist_id}
              className="group bg-white border border-[#E5E1DC] rounded-xl p-4 transition-all duration-300 hover:border-[#B7A89A] hover:-translate-y-1"
            >
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={item.shop_products.shop_image_url}
                  alt={item.shop_products.shop_name}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h2 className="font-medium leading-snug text-[#1A1A1A]">
                {item.shop_products.shop_name}
              </h2>

              <p className="mt-2 font-semibold text-[#8D7B68]">
                ${item.shop_products.shop_price}
              </p>

              <div className="flex gap-4 mt-5">
                <Link
                  href={`/products/${item.shop_products.shop_id}`}
                  className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition"
                >
                  View
                </Link>

                <button
                  onClick={() => removeFromWishlist(item.shop_wishlist_id)}
                  className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
