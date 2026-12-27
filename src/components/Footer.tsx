import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* BRAND COLUMN */}
        <div className="flex flex-col gap-3 md:col-span-1">
          <Link
            href="/"
            className="text-2xl font-black tracking-wider text-red-500 hover:text-red-400 transition flex items-center gap-1.5"
          >
            <span>🍕</span>
            <span>MASSIMO</span>
          </Link>
          <p className="text-xs text-gray-500 leading-relaxed">
            Authentic Italian cuisine crafted with passion, premium ingredients, and time-honored Mediterranean recipes.
          </p>
        </div>

        {/* QUICK NAVIGATION */}
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Explore
          </h4>
          <Link href="/" className="text-xs hover:text-red-400 transition">
            Home
          </Link>
          <Link href="/menu" className="text-xs hover:text-red-400 transition">
            Our Menu
          </Link>
          <Link href="/contact" className="text-xs hover:text-red-400 transition">
            Contact &amp; Reservations
          </Link>
          <Link href="/cart" className="text-xs hover:text-red-400 transition">
            Cart &amp; Checkout
          </Link>
        </div>

        {/* POPULAR CATEGORIES */}
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Categories
          </h4>
          <Link href="/menu/pizzas" className="text-xs hover:text-red-400 transition">
            Artisanal Pizzas
          </Link>
          <Link href="/menu/burgers" className="text-xs hover:text-red-400 transition">
            Flame-Grilled Burgers
          </Link>
          <Link href="/menu/pastas" className="text-xs hover:text-red-400 transition">
            Handmade Pastas
          </Link>
          <Link href="/menu/drinks" className="text-xs hover:text-red-400 transition">
            Beverages &amp; Shakes
          </Link>
          <Link href="/menu/desserts" className="text-xs hover:text-red-400 transition">
            Italian Desserts
          </Link>
        </div>

        {/* HOURS & CONTACT */}
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
            Opening Hours
          </h4>
          <p className="text-xs text-gray-400">
            <span className="text-white font-medium">Mon - Fri:</span> 10:00 AM - 11:00 PM
          </p>
          <p className="text-xs text-gray-400">
            <span className="text-white font-medium">Sat - Sun:</span> 11:00 AM - Midnight
          </p>
          <p className="text-xs text-red-400 font-semibold mt-2">
            📞 Hotline: +1 (123) 456-7890
          </p>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-900 py-6 text-center text-xs text-gray-600">
        <p>&copy; {new Date().getFullYear()} MASSIMO RESTAURANT. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;
