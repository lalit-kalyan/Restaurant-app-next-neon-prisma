"use client";

import CheckoutForm from "@/components/CheckoutForm";
import { Elements } from "@stripe/react-stripe-js";
import { StripeElementsOptions, loadStripe } from "@stripe/stripe-js";
import Link from "next/link";
import { useEffect, useState } from "react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const PayPage = ({ params }: { params: { id: string } }) => {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);

  const { id } = params;

  useEffect(() => {
    const makeRequest = async () => {
      try {
        const res = await fetch(`/api/create-intent/${id}`, {
          method: "POST",
        });
        const data = await res.json();
        setClientSecret(data.clientSecret);
      } catch (err) {
        console.error("Failed to create payment intent:", err);
      } finally {
        setLoading(false);
      }
    };

    makeRequest();
  }, [id]);

  const options: StripeElementsOptions = {
    clientSecret,
    appearance: {
      theme: "stripe",
    },
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-12 px-4 md:px-8 max-w-2xl mx-auto flex flex-col justify-center">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10">
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-100">
          <div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
              🔒 256-Bit Secure Checkout
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2 tracking-tight">
              Complete Payment
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Order ID: <span className="font-mono font-semibold">#{id.slice(-8)}</span>
            </p>
          </div>
          <Link
            href="/cart"
            className="text-xs font-semibold text-gray-400 hover:text-red-500 transition"
          >
            Cancel
          </Link>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500 font-medium">
            Initializing secure payment gateway...
          </div>
        ) : clientSecret ? (
          <Elements options={options} stripe={stripePromise}>
            <CheckoutForm />
          </Elements>
        ) : (
          <div className="py-10 text-center">
            <p className="text-red-500 font-medium mb-3">
              Unable to load payment form.
            </p>
            <Link
              href="/orders"
              className="text-xs font-bold text-white bg-red-500 px-5 py-2.5 rounded-xl inline-block"
            >
              View My Orders
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PayPage;
