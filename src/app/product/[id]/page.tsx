import DeleteButton from "@/components/DeleteButton";
import Price from "@/components/Price";
import { ProductType } from "@/types/types";
import prisma from "@/utils/connect";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const getData = async (id: string): Promise<ProductType> => {
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) throw new Error("Product not found");
  return { ...product, price: Number(product.price) };
};

export const dynamic = "force-dynamic";

const SingleProductPage = async ({ params }: { params: { id: string } }) => {
  const singleProduct = await getData(params.id);

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-10 px-4 md:px-8 lg:px-16 max-w-6xl mx-auto flex flex-col justify-center">
      {/* BREADCRUMB */}
      <nav className="text-xs text-gray-500 font-medium flex items-center gap-2 mb-6">
        <Link href="/" className="hover:text-red-500 transition">
          Home
        </Link>
        <span>/</span>
        <Link href="/menu" className="hover:text-red-500 transition">
          Menu
        </Link>
        <span>/</span>
        <span className="text-red-500 font-semibold">{singleProduct.title}</span>
      </nav>

      {/* PRODUCT CARD CONTAINER */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-10 lg:p-12 relative flex flex-col md:flex-row items-center gap-8 lg:gap-14">
        {/* ADMIN DELETE BUTTON */}
        <div className="absolute top-4 right-4 z-10">
          <DeleteButton id={singleProduct.id} />
        </div>

        {/* IMAGE CONTAINER */}
        {singleProduct.img && (
          <div className="relative w-full md:w-1/2 h-72 sm:h-80 md:h-[380px] lg:h-[440px] flex items-center justify-center rounded-2xl bg-gradient-to-b from-gray-50 to-orange-50/20 p-6 overflow-hidden">
            <div className="relative w-full h-full transform hover:scale-105 transition-transform duration-500">
              <Image
                src={singleProduct.img}
                alt={singleProduct.title}
                className="object-contain drop-shadow-xl"
                fill
                priority
              />
            </div>
          </div>
        )}

        {/* DETAILS CONTAINER */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <span className="self-start text-[11px] uppercase tracking-wider font-extrabold bg-red-50 text-red-500 px-3 py-1 rounded-full border border-red-100">
            Freshly Prepared
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 uppercase tracking-tight">
            {singleProduct.title}
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            {singleProduct.desc}
          </p>

          <div className="border-t border-gray-100 pt-2">
            <Price product={singleProduct} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
