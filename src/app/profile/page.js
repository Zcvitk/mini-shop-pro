"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import Link from "next/link";
import BackButton from "@/components/BackButton";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [orderCount, setOrderCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [profile, setProfile] = useState(null);

  useEffect(function () {
    async function fetchProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      if (user) {
        const { data: profileData } = await supabase
          .from("shop_profiles")
          .select("*")
          .eq("shop_user_id", user.id)
          .maybeSingle();

        setProfile(profileData);

        const { count: ordersCount } = await supabase
          .from("shop_orders")
          .select("*", { count: "exact", head: true })
          .eq("shop_user_id", user.id);

        const { count: wishlistItemsCount } = await supabase
          .from("shop_wishlist")
          .select("*", { count: "exact", head: true })
          .eq("shop_user_id", user.id);

        const { count: reviewsCount } = await supabase
          .from("shop_reviews")
          .select("*", { count: "exact", head: true })
          .eq("shop_user_id", user.id);

        setOrderCount(ordersCount || 0);
        setWishlistCount(wishlistItemsCount || 0);
        setReviewCount(reviewsCount || 0);
      }

      setIsLoading(false);
    }

    fetchProfile();
  }, []);

  if (isLoading) {
    return (
      <p className="text-center text-stone-600 py-20">Loading profile...</p>
    );
  }

  if (!user) {
    return (
      <p className="text-center text-stone-600 py-20">
        Please login to view your profile.
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Account
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">My Profile</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          View your account details, saved products, orders and reviews.
        </p>
      </section>

      <div className="bg-white border border-[#E5E1DC] rounded-xl p-8">
        <div className="flex justify-end mb-6">
          <BackButton className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Username
            </p>
            <p className="text-lg text-[#1A1A1A]">
              {profile?.shop_username || "No username set"}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Email
            </p>
            <p className="text-lg text-[#1A1A1A]">{user.email}</p>
          </div>
        </div>

        <div className="border-t border-[#E5E1DC] pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/orders"
              className="bg-[#F5F3F0] border border-[#E5E1DC] rounded-xl p-6 text-center transition-all duration-300 hover:border-[#B7A89A] hover:-translate-y-1"
            >
              <p className="text-4xl font-light text-[#8D7B68]">{orderCount}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-stone-600">
                Orders
              </p>
            </Link>

            <Link
              href="/wishlist"
              className="bg-[#F5F3F0] border border-[#E5E1DC] rounded-xl p-6 text-center transition-all duration-300 hover:border-[#B7A89A] hover:-translate-y-1"
            >
              <p className="text-4xl font-light text-[#8D7B68]">
                {wishlistCount}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-stone-600">
                Wishlist
              </p>
            </Link>

            <Link
              href="/my-reviews"
              className="bg-[#F5F3F0] border border-[#E5E1DC] rounded-xl p-6 text-center transition-all duration-300 hover:border-[#B7A89A] hover:-translate-y-1"
            >
              <p className="text-4xl font-light text-[#8D7B68]">
                {reviewCount}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-stone-600">
                Reviews
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
