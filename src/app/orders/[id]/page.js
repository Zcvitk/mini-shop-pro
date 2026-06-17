"use client";

import BackButton from "@/components/BackButton";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function OrderDetailsPage({ params }) {
  const { id } = use(params);

  const [order, setOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(
    function () {
      async function fetchOrder() {
        const { data: orderData, error: orderError } = await supabase
          .from("shop_orders")
          .select("*")
          .eq("shop_order_id", id)
          .single();

        if (orderError) {
          setIsLoading(false);
          return;
        }

        setOrder(orderData);

        const { data: itemsData, error: itemsError } = await supabase
          .from("shop_order_items")
          .select(
            `
              *,
              shop_products (
                shop_name,
                shop_image_url,
                shop_price
              )
            `,
          )
          .eq("shop_order_id", id);

        if (!itemsError) {
          setOrderItems(itemsData);
        }

        setIsLoading(false);
      }

      fetchOrder();
    },
    [id],
  );

  if (isLoading) {
    return (
      <p className="text-center text-stone-600 py-20">
        Loading order summary...
      </p>
    );
  }

  if (!order) {
    return <p className="text-center text-stone-600 py-20">Order not found.</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Order Summary
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">
          Order Details
        </h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Review the items included in this order.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        <div className="space-y-4">
          {orderItems.map((item) => (
            <div
              key={item.shop_order_item_id}
              className="bg-white border border-[#E5E1DC] rounded-xl p-5 flex flex-col sm:flex-row gap-5"
            >
              <img
                src={item.shop_products.shop_image_url}
                alt={item.shop_products.shop_name}
                className="w-full sm:w-28 h-40 sm:h-28 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="font-medium text-lg text-[#1A1A1A]">
                  {item.shop_products.shop_name}
                </h2>

                <p className="mt-2 text-sm text-stone-500">
                  Quantity: {item.shop_quantity}
                </p>

                <p className="mt-2 font-semibold text-[#8D7B68]">
                  ${item.shop_price_at_purchase}
                </p>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-white border border-[#E5E1DC] rounded-xl p-6 h-fit">
          <h2 className="text-2xl font-light mb-6">Order Info</h2>

          <div className="space-y-4 text-sm text-stone-600">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-1">
                Order ID
              </p>
              <p className="break-all">{order.shop_order_id}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-1">
                Total
              </p>
              <p className="text-xl font-semibold text-[#8D7B68]">
                ${order.shop_total_price}
              </p>
            </div>
          </div>

          <div className="border-t border-[#E5E1DC] my-6"></div>

          <div className="space-y-3">
            <BackButton className="block text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-[#8D7B68] transition" />

            <Link
              href="/products"
              className="block text-center bg-[#8D7B68] text-white px-6 py-3 transition hover:bg-[#766452]"
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
