"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { supabase } from "@/lib/supabaseClient";

export default function AddReviewForm({ productId }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Please log in to leave a review.");
      return;
    }

    if (comment.trim() === "") {
      toast.error("Please write a review comment.");
      return;
    }

    const { data: purchasedItems, error: purchaseError } = await supabase
      .from("shop_order_items")
      .select(
        `
          *,
          shop_orders (
            shop_user_id
          )
        `,
      )
      .eq("shop_product_id", productId);

    if (purchaseError) {
      toast.error("Error checking purchase history.");
      return;
    }

    const hasPurchased = purchasedItems.some(function (item) {
      return item.shop_orders.shop_user_id === user.id;
    });

    if (!hasPurchased) {
      toast.error("You can review only products you purchased.");
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase.from("shop_reviews").insert({
      shop_product_id: productId,
      shop_user_id: user.id,
      shop_rating: rating,
      shop_comment: comment,
    });

    if (error) {
      toast.error("Error saving review.");
      setIsSubmitting(false);
      return;
    }

    toast.success("Review added.");

    setComment("");
    setRating(5);

    location.reload();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E5E1DC] rounded-xl p-6 mb-8 space-y-5"
    >
      <div>
        <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
          Rating
        </label>

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="
            w-full
            border
            border-[#E5E1DC]
            rounded-xl
            px-4
            py-3
            bg-[#F5F3F0]
            text-[#1A1A1A]
            focus:outline-none
            focus:border-[#8D7B68]
          "
        >
          <option value={5}>★★★★★ Excellent</option>
          <option value={4}>★★★★ Very good</option>
          <option value={3}>★★★ Good</option>
          <option value={2}>★★ Fair</option>
          <option value={1}>★ Poor</option>
        </select>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
          Review
        </label>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this product..."
          rows={4}
          className="
            w-full
            border
            border-[#E5E1DC]
            rounded-xl
            px-4
            py-3
            bg-[#F5F3F0]
            text-[#1A1A1A]
            placeholder:text-stone-400
            focus:outline-none
            focus:border-[#8D7B68]
          "
        />
      </div>

      <button
        disabled={isSubmitting}
        className="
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
        {isSubmitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
