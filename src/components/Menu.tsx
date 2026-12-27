"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const links = [
  { id: 1, title: "Home", url: "/" },
  { id: 2, title: "Our Menu", url: "/menu" },
  { id: 3, title: "Contact & Hours", url: "/contact" },
];

const Menu = () => {
  const [open, setOpen] = useState(false);
  const { status, data: session } = useSession();
  const isLoggedIn = status === "authenticated";

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <div className="" >
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center text-gray-700"
        aria-label="Toggle Navigation"
      >
        <Image
          src={open ? "/close.png" : "/open.png"}
          alt="Menu Toggle"
          width={20}
          height={20}
        />
      </button>

      {open && (
        <div className="fixed inset-x-0 top-16 md:top-20 bottom-0 z-100 bg-gray-950/95 backdrop-blur-xl text-white p-6 sm:p-8 flex flex-col justify-between overflow-y-auto h-[37rem]">
          {/* NAVIGATION LINKS */}
          <div className="flex flex-col gap-5 text-center mt-4">
            <span className="text-[11px] font-bold text-red-400 uppercase tracking-widest">
              Quick Navigation
            </span>

            {links.map((item) => (
              <Link
                href={item.url}
                key={item.id}
                onClick={() => setOpen(false)}
                className="text-2xl sm:text-3xl font-extrabold py-2 hover:text-red-400 transition"
              >
                {item.title}
              </Link>
            ))}

            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="text-2xl sm:text-3xl font-extrabold py-2 hover:text-red-400 transition"
            >
              Shopping Cart
            </Link>

            <div className="h-px bg-white/10 my-3"></div>

            {isLoggedIn ? (
              <div className="flex flex-col gap-3">
                <Link
                  href="/orders"
                  onClick={() => setOpen(false)}
                  className="text-xl font-bold text-gray-200 hover:text-red-400 transition py-1"
                >
                  My Orders
                </Link>

                {session?.user?.isAdmin && (
                  <Link
                    href="/add"
                    onClick={() => setOpen(false)}
                    className="text-xl font-bold text-amber-400 hover:text-amber-300 transition py-1"
                  >
                    + Add Food Item (Admin)
                  </Link>
                )}

                <button
                  onClick={() => {
                    setOpen(false);
                    signOut();
                  }}
                  className="text-sm font-bold text-red-400 hover:text-red-300 transition mt-2 py-2"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 pt-2 max-w-xs mx-auto w-full">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="bg-white text-gray-900 font-bold py-3.5 rounded-xl text-sm transition hover:bg-gray-100 shadow-sm"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="bg-red-500 text-white font-bold py-3.5 rounded-xl text-sm transition hover:bg-red-600 shadow-md shadow-red-500/25"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>

          {/* FOOTER CALL-OUT */}
          <div className="text-center text-xs text-gray-400 pt-6 border-t border-white/10 mt-6">
            <p>
              Direct Order Line:{" "}
              <a href="tel:12345678" className="text-white font-bold underline">
                123 456 78
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
