import React from "react";
import Menu from "./Menu";
import Link from "next/link";
import CartIcon from "./CartIcon";
import Image from "next/image";
import UserLinks from "./UserLinks";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="h-16 md:h-20 px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* 1. BRAND LOGO (LEFT) */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2 group py-1"
          >
            <span className="text-2xl sm:text-3xl transition-transform duration-300 group-hover:rotate-12">
              🍕
            </span>
            <span className="text-xl sm:text-2xl md:text-3xl font-black tracking-wider text-red-500 group-hover:text-red-600 transition">
              MASSIMO
            </span>
          </Link>
        </div>

        {/* 2. NAVIGATION LINKS (CENTER - MD+) */}
        <nav className="hidden  md:flex items-center gap-6 lg:gap-8 xl:gap-10 text-sm font-bold text-gray-700">
          <Link
            href="/"
            className="hover:text-red-500 transition-colors py-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-red-500 after:transition-all after:duration-200"
          >
            Home
          </Link>
          <Link
            href="/menu"
            className="hover:text-red-500 transition-colors py-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-red-500 after:transition-all after:duration-200"
          >
            Menu
          </Link>
          <Link
            href="/contact"
            className="hover:text-red-500 transition-colors py-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-red-500 after:transition-all after:duration-200"
          >
            Contact
          </Link>
        </nav>

        {/* 3. RIGHT ACTIONS (DESKTOP & MOBILE) */}
        <div className="flex items-center gap-3 sm:gap-4 md:gap-5 flex-shrink-0">
          {/* Hotline pill (Visible only on xl screens) */}
          <a
            href="tel:12345678"
            className="hidden xl:flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-orange-600 px-3.5 py-1.5 rounded-full text-xs font-bold transition border border-orange-200/60"
            title="Order Hotline"
          >
            <Image src="/phone.png" alt="Phone" width={14} height={14} />
            <span>123 456 78</span>
          </a>

          {/* User auth links (Shown on md+) */}
          <div className="hidden md:flex items-center">
            <UserLinks />
          </div>

          <div className="hidden md:block h-5 w-px bg-gray-200"></div>

          {/* Cart Icon with Counter */}
          <CartIcon />

          {/* Mobile hamburger menu button (Visible on screens < md) */}
          <div className="md:hidden flex items-center ml-1">
            <Menu />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
