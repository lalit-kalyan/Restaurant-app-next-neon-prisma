"use client";
import { useCartStore } from "@/utils/store";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";

const CartIcon = () => {
  const { totalItems } = useCartStore();

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  return (
    <Link
      href="/cart"
      className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full transition group border border-red-100/80 flex-shrink-0"
      title="Shopping Cart"
    >
      <div className="relative w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110">
        <Image src="/cart.png" alt="Cart" fill className="object-contain" />
      </div>
      <span className="text-xs font-black text-red-600">
        {totalItems}
      </span>
      <span className="text-xs font-bold text-gray-700 hidden xl:inline">
        Items
      </span>
    </Link>
  );
};

export default CartIcon;
