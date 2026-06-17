"use client";

import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function CheckoutSuccessPage({ params }) {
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

        if (itemsError) {
          toast.error("Error loading order items.");
        } else {
          setOrderItems(itemsData);
        }
        setIsLoading(false);
      }
      fetchOrder();
    },
    [id],
  );

  if (isLoading) {
    return <p className="p-8">Loading order summary...</p>;
  }

  if (!order) {
    return <p className="p-8">Order not found.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Order placed successfully</h1>

      <p className="text-gray-600 mb-2">Order ID: {order.shop_order_id}</p>

      <p className="text-gray-600 mb-6">Total: ${order.shop_total_price}</p>

      <div className="space-y-4 mb-8">
        {orderItems.map((item) => (
          <div key={item.shop_order_item_id} className="border rounded-lg p-4">
            <h2 className="font-semibold">{item.shop_products.shop_name}</h2>

            <img
              src={item.shop_products.shop_image_url}
              alt={item.shop_products.shop_name}
              className="w-24 h-24 object-cover rounded"
            />
            <p>Quantity: {item.shop_quantity}</p>
            <p>Price at purchase: ${item.shop_price_at_purchase}</p>
          </div>
        ))}
      </div>

      <Link
        href="/products"
        className="inline-block bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
      >
        Continue shopping
      </Link>
    </div>
  );
}
