"use client";

import { useCartStore } from "@/utils/store";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const CartPage = () => {
  const { products, totalItems, totalPrice, removeFromCart } = useCartStore();
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingCheckout, setLoadingCheckout] = useState(false);

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  const handleCheckout = async () => {
    if (!session) {
      toast.info("Please log in to complete your checkout");
      router.push("/login");
      return;
    }

    if (products.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setLoadingCheckout(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          price: totalPrice,
          products,
          status: "Not Paid!",
          userEmail: session.user.email,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to create order");
      } else {
        router.push(`/pay/${data.id}`);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while processing your order");
    } finally {
      setLoadingCheckout(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-10 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-2">
        <span>Shopping Cart</span>
        <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-0.5 rounded-full">
          {totalItems} item{totalItems === 1 ? "" : "s"}
        </span>
      </h1>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center max-w-lg mx-auto flex flex-col items-center gap-4">
          <div className="text-5xl">🛒</div>
          <h2 className="text-xl font-bold text-gray-800">Your cart is empty</h2>
          <p className="text-gray-500 text-sm">
            Looks like you haven&apos;t added anything to your cart yet. Hungry?
            Check out our mouthwatering menu!
          </p>
          <Link
            href="/menu"
            className="mt-2 bg-red-500 hover:bg-red-600 text-white font-bold px-7 py-3 rounded-xl transition text-sm shadow-sm shadow-red-500/25"
          >
            Explore Menu &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* PRODUCTS LIST (2 COLS) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {products.map((item) => (
              <div
                key={`${item.id}-${item.optionTitle || "default"}`}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between gap-4 transition hover:shadow-md"
              >
                {/* PRODUCT IMAGE */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-gray-50 rounded-xl p-2 overflow-hidden">
                  <Image
                    src={item.img || "/temporary/p1.png"}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* DETAILS */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base uppercase tracking-tight truncate">
                    {item.title}
                  </h3>
                  {item.optionTitle && (
                    <span className="inline-block text-[11px] font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-md mt-1">
                      {item.optionTitle}
                    </span>
                  )}
                  <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                    <span>Qty: <strong className="text-gray-800">{item.quantity}</strong></span>
                    <span>&bull;</span>
                    <span>Price: <strong className="text-gray-800">${item.price.toFixed(2)}</strong></span>
                  </div>
                </div>

                {/* TOTAL FOR ITEM */}
                <div className="text-right flex flex-col items-end gap-2">
                  <span className="font-extrabold text-base sm:text-lg text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item)}
                    className="text-xs text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1.5 rounded-lg transition"
                    title="Remove item"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY (1 COL) */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-5 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 pb-3 border-b border-gray-100">
              Order Summary
            </h2>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal ({totalItems} items)</span>
              <span className="font-semibold text-gray-900">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Estimated Tax (VAT 5%)</span>
              <span className="font-semibold text-gray-900">$0.00</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600 items-center">
              <span>Delivery Charges</span>
              <span className="text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md text-xs">
                FREE
              </span>
            </div>

            <hr className="border-gray-100 my-1" />

            <div className="flex justify-between text-base md:text-lg font-black text-gray-900">
              <span>Total Amount</span>
              <span className="text-red-500">${totalPrice.toFixed(2)}</span>
            </div>

            <button
              disabled={loadingCheckout}
              onClick={handleCheckout}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-md shadow-red-500/25 transition duration-200 uppercase tracking-wider text-sm disabled:opacity-50 mt-2"
            >
              {loadingCheckout ? "Processing..." : "Proceed to Checkout &rarr;"}
            </button>

            <Link
              href="/menu"
              className="text-center text-xs text-gray-500 hover:text-red-500 font-medium transition"
            >
              &larr; Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
