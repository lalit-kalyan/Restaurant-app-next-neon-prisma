import { ProductType } from "@/types/types";
import prisma from "@/utils/connect";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const getData = async (): Promise<ProductType[]> => {
  try {
    const products = await prisma.product.findMany({
      where: { isFeatured: true },
    });
    return products.map((p) => ({ ...p, price: Number(p.price) }));
  } catch (error) {
    console.error("Failed to load featured products:", error);
    return [];
  }
};

const Featured = async () => {
  const featuredProducts = await getData();

  if (!featuredProducts.length) return null;

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      {/* SECTION HEADER */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-red-500 font-bold text-xs uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
            Chef&apos;s Specials
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mt-2">
            Most Popular Dishes
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Handpicked favorites loved by thousands of our happy customers.
          </p>
        </div>
        <Link
          href="/menu"
          className="text-red-500 hover:text-red-600 font-bold text-sm flex items-center gap-1 group self-start md:self-auto"
        >
          View Full Menu
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </Link>
      </div>

      {/* HORIZONTAL SCROLL CARDS CONTAINER */}
      <div className="w-full overflow-x-auto scroll-smooth pb-4 px-4 md:px-8 scrollbar-thin scrollbar-thumb-gray-200">
        <div className="flex gap-6 w-max max-w-none py-2">
          {featuredProducts.map((item) => (
            <div
              key={item.id}
              className="w-[280px] sm:w-[320px] md:w-[340px] bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* IMAGE CONTAINER */}
              <div className="relative h-44 sm:h-52 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-gray-50 to-orange-50/30 p-4">
                {item.img && (
                  <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-red-500 shadow-sm">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              {/* DETAILS */}
              <div className="flex flex-col gap-2.5 mt-4 text-center">
                <h3 className="text-lg font-bold text-gray-800 uppercase tracking-tight group-hover:text-red-500 transition line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs line-clamp-2 h-8 leading-relaxed">
                  {item.desc}
                </p>

                {/* ACTION BUTTON */}
                <Link
                  href={`/product/${item.id}`}
                  className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition shadow-sm shadow-red-500/20 text-center block"
                >
                  Order Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
