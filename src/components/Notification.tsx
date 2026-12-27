import React from "react";
import Link from "next/link";

const Notification = () => {
  return (
    <div className="bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white px-4 py-2 text-xs md:text-sm font-medium flex items-center justify-center text-center gap-2 tracking-wide shadow-sm">
      <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider">
        Special Offer
      </span>
      <span>
        Free delivery for all orders over $40!{" "}
        <Link href="/menu" className="underline font-bold hover:text-yellow-200 transition">
          Order Now &rarr;
        </Link>
      </span>
    </div>
  );
};

export default Notification;
