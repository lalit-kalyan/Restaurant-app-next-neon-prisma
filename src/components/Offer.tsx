import Image from "next/image";
import Link from "next/link";
import React from "react";
import CountDown from "./CountDown";

const Offer = () => {
  return (
    <section className="bg-gradient-to-r from-gray-950 via-zinc-900 to-black text-white relative overflow-hidden py-12 md:py-16">
      {/* BACKGROUND ACCENT GLOW */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* TEXT CONTENT */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-6 max-w-xl">
          <span className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            Limited Time Deal 🔥
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Double Bacon Burger &amp; Seasoned Fries
          </h2>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Grab our bestselling flame-grilled beef burger paired with golden crispy truffle parmesan fries and an ice-cold beverage for a special promotional price.
          </p>

          {/* DYNAMIC COUNTDOWN TIMER */}
          <div className="pt-2">
            <CountDown />
          </div>

          <div className="pt-2">
            <Link
              href="/menu"
              className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 px-8 rounded-full shadow-lg shadow-red-500/30 transition transform hover:-translate-y-0.5 text-sm uppercase tracking-wider"
            >
              Claim Offer Now &rarr;
            </Link>
          </div>
        </div>

        {/* IMAGE CONTAINER */}
        <div className="flex-1 w-full relative h-64 sm:h-80 md:h-[380px] lg:h-[440px] flex items-center justify-center">
          <div className="relative w-full h-full transform hover:scale-105 transition-transform duration-500">
            <Image
              src="/offerProduct.png"
              alt="Special Burger Offer"
              fill
              className="object-contain drop-shadow-[0_20px_35px_rgba(255,0,0,0.15)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;
