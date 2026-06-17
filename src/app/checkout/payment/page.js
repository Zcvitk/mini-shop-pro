"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function PaymentPage() {
  const [cardNumber, setCardNumber] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const { clearCart } = useCart();

  async function handleFakePayment(e) {
    e.preventDefault();
    setIsPaying(true);

    if (cardNumber !== "4242424242424242") {
      toast.error("Payment failed. Use test card 4242424242424242.");
      setIsPaying(false);
      return;
    }

    const pendingOrder = JSON.parse(localStorage.getItem("pendingOrder"));

    if (!pendingOrder || pendingOrder.length === 0) {
      toast.error("No pending order found.");
      setIsPaying(false);
      return;
    }

    const totalPrice = pendingOrder.reduce(function (total, item) {
      return total + item.shop_price * item.quantity;
    }, 0);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Please log in to complete payment.");
      setIsPaying(false);
      return;
    }

    const { data: orderData, error } = await supabase
      .from("shop_orders")
      .insert([
        {
          shop_user_id: user.id,
          shop_total_price: totalPrice,
          shop_status: "paid",
        },
      ])
      .select();

    if (error) {
      toast.error("Error creating order.");
      setIsPaying(false);
      return;
    }

    const orderId = orderData[0].shop_order_id;

    const orderItems = pendingOrder.map(function (item) {
      return {
        shop_order_id: orderId,
        shop_product_id: item.shop_id,
        shop_quantity: item.quantity,
        shop_price_at_purchase: item.shop_price,
      };
    });

    const { error: itemsError } = await supabase
      .from("shop_order_items")
      .insert(orderItems);

    if (itemsError) {
      toast.error("Error creating order items.");
      setIsPaying(false);
      return;
    }

    for (const item of pendingOrder) {
      const newStock = item.shop_stock - item.quantity;

      const { error: stockError } = await supabase
        .from("shop_products")
        .update({ shop_stock: newStock })
        .eq("shop_id", item.shop_id);

      if (stockError) {
        toast.error("Error updating stock.");
        setIsPaying(false);
        return;
      }
    }

    localStorage.removeItem("pendingOrder");
    localStorage.removeItem("cartItems");
    clearCart();

    toast.success("Payment successful.");

    window.location.href = `/orders/${orderId}`;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Checkout
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">Payment</h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Complete your test payment using the demo card number.
        </p>
      </section>

      <div className="max-w-md mx-auto bg-white border border-[#E5E1DC] rounded-xl p-8">
        <div className="bg-[#F5F3F0] border border-[#E5E1DC] rounded-xl p-4 mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
            Test Card
          </p>

          <p className="text-stone-600">4242424242424242</p>
        </div>

        <form onSubmit={handleFakePayment} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Card Number
            </label>

            <input
              type="text"
              placeholder="4242424242424242"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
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
            disabled={isPaying}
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
            {isPaying ? "Processing..." : "Pay Now"}
          </button>
        </form>
      </div>
    </div>
  );
}
