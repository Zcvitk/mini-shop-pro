"use client";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import BackButton from "@/components/BackButton";

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(function () {
    async function fetchReviews() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("shop_reviews")
        .select(
          `
          *,
          shop_products (
            shop_id,
            shop_name,
            shop_image_url
          )
        `,
        )
        .eq("shop_user_id", user.id)
        .order("shop_created_at", { ascending: false });

      if (error) {
        toast.error("Error loading reviews.");
      } else {
        setReviews(data);
      }

      setIsLoading(false);
    }

    fetchReviews();
  }, []);

  if (isLoading) {
    return (
      <p className="text-center text-stone-600 py-20">Loading reviews...</p>
    );
  }

  async function deleteReview(reviewId) {
    const confirmed = confirm("Delete this review?");

    if (!confirmed) {
      return;
    }

    const { error } = await supabase
      .from("shop_reviews")
      .delete()
      .eq("shop_review_id", reviewId);

    if (error) {
      toast.error("Error deleting review.");
      return;
    }

    toast.success("Review deleted.");

    setReviews(function (currentReviews) {
      return currentReviews.filter(
        (review) => review.shop_review_id !== reviewId,
      );
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Account
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">My Reviews</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Manage the reviews you have shared with the community.
        </p>
      </section>

      <div className="flex justify-end mb-8">
        <BackButton className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition" />
      </div>

      {reviews.length === 0 ? (
        <div className="bg-white border border-[#E5E1DC] rounded-xl p-10 text-center">
          <p className="text-stone-600 mb-6">
            You have not written any reviews yet.
          </p>

          <Link
            href="/products"
            className="inline-block bg-[#8D7B68] text-white px-6 py-3 transition hover:bg-[#766452]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.shop_review_id}
              className="
    bg-white
    border
    border-[#E5E1DC]
    rounded-xl
    p-6
  "
            >
              <div className="flex gap-4">
                <img
                  src={review.shop_products.shop_image_url}
                  alt={review.shop_products.shop_name}
                  className="w-24 h-24 object-cover rounded-xl"
                />

                <div>
                  <Link
                    href={`/products/${review.shop_products.shop_id}`}
                    className="
  font-medium
  text-[#1A1A1A]
  hover:text-[#8D7B68]
  transition
"
                  >
                    {review.shop_products.shop_name}
                  </Link>

                  <p className="mt-2 text-[#B7A89A]">
                    {"★".repeat(review.shop_rating)}
                  </p>

                  <p className="text-stone-600 mt-3 leading-relaxed">
                    {review.shop_comment}
                  </p>

                  <button
                    onClick={() => deleteReview(review.shop_review_id)}
                    className="
    text-sm
    uppercase
    tracking-[0.15em]
    text-red-500
    hover:text-red-700
    transition
  "
                  >
                    Delete
                  </button>
                  <Link
                    href={`/my-reviews/${review.shop_review_id}/edit`}
                    className="
  text-sm
  uppercase
  tracking-[0.15em]
  text-[#8D7B68]
  hover:text-[#766452]
  transition
  ml-4
"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
