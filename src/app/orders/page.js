"use client";

import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import toast from "react-hot-toast";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(function () {
    async function fetchOrders() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { data, error } = await supabase
        .from("shop_orders")
        .select("*")
        .eq("shop_user_id", user.id)
        .order("shop_created_at", { ascending: false });

      if (error) {
        toast.error("Error loading orders.");
      } else {
        setOrders(data);
      }

      setIsLoading(false);
    }

    fetchOrders();
  }, []);

  if (isLoading) {
    return (
      <p className="text-center text-stone-600 py-20">Loading orders...</p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Account
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">My Orders</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          View your previous orders and purchase details.
        </p>
      </section>

      <div className="flex justify-end mb-8">
        <BackButton className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition" />
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-[#E5E1DC] rounded-xl p-10 text-center">
          <p className="text-stone-600 mb-6">You have no orders yet.</p>

          <Link
            href="/products"
            className="inline-block bg-[#8D7B68] text-white px-6 py-3 transition hover:bg-[#766452]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.shop_order_id}
              className="bg-white border border-[#E5E1DC] rounded-xl p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
                    Order #{order.shop_order_id}
                  </p>

                  <p className="text-sm text-stone-500">
                    {new Date(order.shop_created_at).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      },
                    )}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm border ${
                      order.shop_status === "paid"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : order.shop_status === "pending"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : order.shop_status === "shipped"
                            ? "bg-blue-50 text-blue-700 border-blue-200"
                            : "bg-stone-50 text-stone-700 border-stone-200"
                    }`}
                  >
                    {order.shop_status}
                  </span>

                  <p className="font-semibold text-[#8D7B68]">
                    ${Number(order.shop_total_price).toFixed(2)}
                  </p>

                  <Link
                    href={`/orders/${order.shop_order_id}`}
                    className="text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition"
                  >
                    View Order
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
