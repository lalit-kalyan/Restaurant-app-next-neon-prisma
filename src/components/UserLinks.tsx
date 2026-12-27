"use client";
import Link from "next/link";
import React from "react";
import { useSession, signOut } from "next-auth/react";

const UserLinks = () => {
  const { status, data: session } = useSession();

  return (
    <div className="flex items-center text-sm font-semibold whitespace-nowrap">
      {status === "authenticated" ? (
        <div className="flex items-center gap-3">
          <Link
            href="/orders"
            className="text-gray-700 hover:text-red-500 transition px-2 py-1"
          >
            My Orders
          </Link>

          {session?.user?.isAdmin && (
            <Link
              href="/add"
              className="bg-amber-500 hover:bg-amber-600 text-white text-xs px-3 py-1.5 rounded-lg transition font-bold"
            >
              + Add Dish
            </Link>
          )}

          <button
            onClick={() => signOut()}
            className="text-xs text-red-500 hover:text-white bg-red-50 hover:bg-red-500 border border-red-200 hover:border-red-500 px-3 py-1.5 rounded-lg transition font-bold"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-gray-700 hover:text-red-500 px-3 py-1.5 transition text-sm font-bold"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold transition shadow-sm shadow-red-500/20"
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserLinks;
