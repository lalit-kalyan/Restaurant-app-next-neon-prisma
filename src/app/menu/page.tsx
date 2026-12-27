import { MenuType } from "@/types/types";
import prisma from "@/utils/connect";
import Link from "next/link";
import React from "react";

const getData = async (): Promise<MenuType> => {
  try {
    return await prisma.category.findMany();
  } catch (err) {
    console.error("Failed to load categories:", err);
    return [];
  }
};

export const dynamic = "force-dynamic";

const MenuPage = async () => {
  const menu = await getData();

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-12 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-red-500 font-bold text-xs uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
          Delicious Offerings
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-2 tracking-tight">
          Explore Our Menu
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          Select a category to discover our handcrafted recipes made with fresh, authentic ingredients.
        </p>
      </div>

      {/* CATEGORY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {menu.map((category) => (
          <Link
            href={`/menu/${category.slug}`}
            key={category.id}
            className="group relative h-72 md:h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 bg-cover bg-center flex flex-col justify-end p-6 border border-gray-100"
            style={{ backgroundImage: `url(${category.img})` }}
          >
            {/* GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent transition-opacity group-hover:from-black/90"></div>

            {/* CONTENT */}
            <div className="relative z-10 flex flex-col gap-2">
              <span className="self-start text-[10px] uppercase tracking-wider font-extrabold bg-red-500 text-white px-2.5 py-0.5 rounded-full">
                Category
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white capitalize group-hover:text-red-400 transition-colors">
                {category.title}
              </h2>
              <p className="text-gray-200 text-xs line-clamp-2 leading-relaxed">
                {category.desc}
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl group-hover:bg-red-500 transition duration-300">
                  Explore Dishes &rarr;
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
