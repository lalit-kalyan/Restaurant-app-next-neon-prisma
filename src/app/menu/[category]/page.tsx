import { ProductType } from "@/types/types";
import prisma from "@/utils/connect";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const getData = async (category: string): Promise<ProductType[]> => {
  try {
    const products = await prisma.product.findMany({
      where: { catSlug: category },
    });
    return products.map((p) => ({ ...p, price: Number(p.price) }));
  } catch (error) {
    console.error("Failed to load products for category:", error);
    return [];
  }
};

type Props = {
  params: { category: string };
};

export const dynamic = "force-dynamic";

const CategoryPage = async ({ params }: Props) => {
  const products = await getData(params.category);
  const formattedCategory =
    params.category.charAt(0).toUpperCase() + params.category.slice(1);

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-10 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* BREADCRUMB & HEADER */}
      <div className="mb-8">
        <nav className="text-xs text-gray-500 font-medium flex items-center gap-2 mb-2">
          <Link href="/" className="hover:text-red-500 transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/menu" className="hover:text-red-500 transition">
            Menu
          </Link>
          <span>/</span>
          <span className="text-red-500 font-semibold capitalize">
            {params.category}
          </span>
        </nav>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              {formattedCategory}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Showing {products.length} delicious {params.category} items ready to order.
            </p>
          </div>
          <Link
            href="/menu"
            className="text-xs font-bold text-gray-600 hover:text-red-500 bg-gray-100 hover:bg-gray-200 px-3.5 py-2 rounded-lg transition self-start sm:self-auto"
          >
            &larr; Back to Categories
          </Link>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      {products.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-gray-500 text-lg font-medium">
            No products found in this category.
          </p>
          <Link
            href="/menu"
            className="mt-4 inline-block bg-red-500 text-white font-bold text-sm px-6 py-2.5 rounded-full"
          >
            Explore Other Categories
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((item) => (
            <Link
              href={`/product/${item.id}`}
              key={item.id}
              className="group bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              {/* IMAGE CONTAINER */}
              <div className="relative h-48 sm:h-52 w-full flex items-center justify-center rounded-xl bg-gradient-to-b from-gray-50 to-orange-50/20 p-4 overflow-hidden">
                {item.img && (
                  <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-110">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
                {/* PRICE BADGE */}
                <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-red-500 text-xs font-extrabold px-3 py-1 rounded-full shadow-sm border border-gray-100">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              {/* INFO CONTAINER */}
              <div className="mt-4 flex flex-col gap-2">
                <h3 className="font-bold text-gray-900 text-base uppercase tracking-tight group-hover:text-red-500 transition line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs line-clamp-2 h-8 leading-relaxed">
                  {item.desc}
                </p>

                {/* BOTTOM ACTION */}
                <div className="mt-3 flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-medium">
                    {item.options?.length ? `${item.options.length} options` : "Standard"}
                  </span>
                  <span className="text-xs font-bold text-red-500 group-hover:text-red-600 flex items-center gap-1">
                    Order Now &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
