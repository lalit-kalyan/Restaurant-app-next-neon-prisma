"use client";

import { ProductType } from "@/types/types";
import { useCartStore } from "@/utils/store";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Price = ({ product }: { product: ProductType }) => {
  const [total, setTotal] = useState(product.price);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);
  const { addToCart } = useCartStore();

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    if (product.options?.length) {
      setTotal(
        quantity * (product.price + product.options[selected].additionalPrice)
      );
    } else {
      setTotal(quantity * product.price);
    }
  }, [quantity, selected, product.options, product.price]);

  const handleCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      img: product.img,
      price: total,
      ...(product.options?.length && {
        optionTitle: product.options[selected].title,
      }),
      quantity: quantity,
    });
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="flex flex-col gap-5 pt-4">
      {/* PRICE DISPLAY */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl md:text-4xl font-extrabold text-red-500">
          ${total.toFixed(2)}
        </span>
        <span className="text-xs text-gray-400 font-medium">
          (Total price for {quantity} item{quantity > 1 ? "s" : ""})
        </span>
      </div>

      {/* OPTIONS CONTAINER */}
      {product.options && product.options.length > 0 && (
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Select Size / Option:
          </label>
          <div className="flex flex-wrap gap-2.5">
            {product.options.map((option: any, index: number) => (
              <button
                key={option.title}
                type="button"
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  selected === index
                    ? "bg-red-500 text-white border-red-500 shadow-sm shadow-red-500/30"
                    : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:bg-red-50/50"
                }`}
                onClick={() => setSelected(index)}
              >
                <span>{option.title}</span>
                {option.additionalPrice > 0 && (
                  <span className="ml-1 opacity-80">
                    (+${option.additionalPrice})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* QUANTITY AND ADD BUTTON CONTAINER */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        {/* QUANTITY SELECTOR */}
        <div className="flex items-center justify-between bg-gray-100 rounded-xl px-4 py-2.5 sm:w-44 border border-gray-200">
          <span className="text-xs font-semibold text-gray-600">Qty</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center font-bold text-gray-700 hover:bg-gray-200 transition text-sm disabled:opacity-40"
              onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
              disabled={quantity <= 1}
            >
              &minus;
            </button>
            <span className="font-bold text-sm text-gray-900 w-4 text-center">
              {quantity}
            </span>
            <button
              type="button"
              className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center font-bold text-gray-700 hover:bg-gray-200 transition text-sm disabled:opacity-40"
              onClick={() => setQuantity((prev) => (prev < 20 ? prev + 1 : 20))}
              disabled={quantity >= 20}
            >
              &#43;
            </button>
          </div>
        </div>

        {/* ADD TO CART BUTTON */}
        <button
          type="button"
          className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl transition shadow-md shadow-red-500/25 flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
          onClick={handleCart}
        >
          <span>🛒 Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default Price;
