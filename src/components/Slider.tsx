"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const data = [
  {
    id: 1,
    subtitle: "AUTHENTIC ITALIAN TASTE",
    title: "Always Fresh, Always Crispy & Piping Hot",
    desc: "Crafted with handmade sourdough, imported mozzarella, and slow-simmered San Marzano tomato sauce.",
    image: "/slide1.png",
    cta: "Order Now",
    link: "/menu",
  },
  {
    id: 2,
    subtitle: "LIGHTNING FAST DELIVERY",
    title: "Delivering Hot Food Wherever You Are in NY",
    desc: "Order your favorite pizzas, burgers, and handmade pastas straight to your doorstep in 30 minutes.",
    image: "/slide2.png",
    cta: "Explore Menu",
    link: "/menu",
  },
  {
    id: 3,
    subtitle: "FAMILY FEAST SPECIAL",
    title: "The Perfect Meal To Share With Your Loved Ones",
    desc: "Special combo deals packed with giant sharing pizzas, garlic bread, crispy wings, and desserts.",
    image: "/slide3.jpg",
    cta: "See Deals",
    link: "/menu",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () =>
        setCurrentSlide((prev) => (prev === data.length - 1 ? 0 : prev + 1)),
      4500
    );
    return () => clearInterval(interval);
  }, []);

  const slide = data[currentSlide];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50/60 via-orange-50/40 to-red-50/50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center min-h-[calc(100vh-6rem)] md:min-h-[580px] lg:min-h-[640px] px-6 md:px-12 lg:px-16 py-10 lg:py-0 gap-8">
        {/* TEXT CONTAINER */}
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-5 max-w-xl">
          <span className="inline-block text-xs md:text-sm font-bold tracking-widest text-red-500 uppercase bg-red-100/70 px-3.5 py-1 rounded-full">
            {slide.subtitle}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.15] tracking-tight transition-all duration-500">
            {slide.title}
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            {slide.desc}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <Link
              href={slide.link}
              className="bg-red-500 hover:bg-red-600 text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-red-500/25 transition duration-200 transform hover:-translate-y-0.5 text-sm md:text-base"
            >
              {slide.cta} &rarr;
            </Link>
            <Link
              href="/contact"
              className="bg-white hover:bg-gray-100 text-gray-800 font-semibold px-6 py-3.5 rounded-full border border-gray-200 transition text-sm md:text-base shadow-sm"
            >
              Contact Us
            </Link>
          </div>

          {/* SLIDE INDICATOR DOTS */}
          <div className="flex items-center gap-2 pt-6">
            {data.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? "w-8 bg-red-500"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* IMAGE CONTAINER */}
        <div className="w-full flex-1 relative h-64 sm:h-80 md:h-[420px] lg:h-[500px]">
          <div className="relative w-full h-full transform hover:scale-105 transition-transform duration-700">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;
