"use client";

import toast from "react-hot-toast";
import { supabase } from "@/lib/supabaseClient";

export default function WishlistButton({ productId }) {
  async function handleAddToWishlist() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Login to add product to wishlist");
      return;
    }

    const { error } = await supabase.from("shop_wishlist").insert({
      shop_user_id: user.id,
      shop_product_id: productId,
    });

    if (error) {
      toast.error("Could not add to wishlist");
      return;
    }
    toast.success("Added to wishlist");
  }

  return (
    <button
      onClick={handleAddToWishlist}
      className="
      mt-4
      w-full
      border
      border-[#E5E1DC]
      text-[#8D7B68]
      px-4
      py-3
      rounded-xl
      transition-all
      duration-300
      hover:border-[#B7A89A]
      hover:bg-[#F5F3F0]
    "
    >
      Add to Wishlist
    </button>
  );
}
