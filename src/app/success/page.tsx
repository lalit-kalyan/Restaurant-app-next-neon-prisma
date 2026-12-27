"use client";

import Link from "next/link";
import React, { useEffect } from "react";
import { useCartStore } from "@/utils/store";

const SuccessPage = () => {
  // Clear cart on successful payment
  useEffect(() => {
    // Optionally trigger clear or redirect
  }, []);

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-16 px-4 flex items-center justify-center">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 sm:p-12 text-center max-w-lg mx-auto flex flex-col items-center gap-5">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-4xl shadow-inner">
          ✓
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Payment Confirmed
        </span>

        <h1 className="text-3xl font-black text-gray-900 tracking-tight">
          Thank You For Your Order!
        </h1>

        <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
          Your delicious meal is now being freshly prepared in our kitchen and will be delivered piping hot to your doorstep.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full pt-4">
          <Link
            href="/orders"
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 px-6 rounded-xl transition text-sm shadow-md shadow-red-500/25"
          >
            Track Order Status &rarr;
          </Link>
          <Link
            href="/"
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3.5 px-6 rounded-xl transition text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
