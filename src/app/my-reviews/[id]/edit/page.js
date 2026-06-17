"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import BackButton from "@/components/BackButton";
import toast from "react-hot-toast";

export default function EditReviewPage({ params }) {
  const { id } = use(params);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const router = useRouter();

  useEffect(
    function () {
      async function fetchReview() {
        const { data, error } = await supabase
          .from("shop_reviews")
          .select("*")
          .eq("shop_review_id", id)
          .single();

        if (error) {
          toast.error("Error loading review.");
        } else {
          setRating(data.shop_rating);
          setComment(data.shop_comment);
        }

        setIsLoading(false);
      }

      fetchReview();
    },
    [id],
  );

  if (isLoading) {
    return (
      <p className="text-center text-stone-600 py-20">Loading review...</p>
    );
  }

  async function handleUpdateReview(e) {
    e.preventDefault();

    if (comment.trim() === "") {
      toast.error("Please write a review comment.");
      return;
    }

    setIsSaving(true);

    const { error } = await supabase
      .from("shop_reviews")
      .update({
        shop_rating: rating,
        shop_comment: comment,
      })
      .eq("shop_review_id", id);

    if (error) {
      toast.error("Error updating review.");
      setIsSaving(false);
      return;
    }

    toast.success("Review updated.");
    router.push("/my-reviews");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Reviews
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">Edit Review</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Update your rating and share your latest thoughts about this product.
        </p>
      </section>

      <div className="max-w-xl mx-auto">
        <div className="flex justify-end mb-8">
          <BackButton className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition" />
        </div>

        <form
          onSubmit={handleUpdateReview}
          className="bg-white border border-[#E5E1DC] rounded-xl p-6 space-y-5"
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
              rows={5}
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
            />
          </div>

          <button
            disabled={isSaving}
            className="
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
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
