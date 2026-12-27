"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, useState } from "react";
import { toast } from "react-toastify";

type Inputs = {
  title: string;
  desc: string;
  price: number;
  catSlug: string;
};

type Option = {
  title: string;
  additionalPrice: number;
};

const AddPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [input, setInput] = useState<Inputs>({
    title: "",
    desc: "",
    price: 0,
    catSlug: "pizzas",
  });

  const [option, setOption] = useState<Option>({
    title: "",
    additionalPrice: 0,
  });

  const [options, setOptions] = useState<Option[]>([]);
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState(false);

  if (status === "loading") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 font-medium">Loading...</p>
      </div>
    );
  }

  if (status === "unauthenticated" || !session?.user.isAdmin) {
    router.push("/");
    return null;
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setInput((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleChangeImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    const item = (target.files as FileList)[0];
    if (item) {
      setFile(item);
      setPreview(URL.createObjectURL(item));
    }
  };

  const upload = async () => {
    if (!file) return null;
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "restaurant");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/param1408/image/upload",
        {
          method: "POST",
          body: data,
        }
      );
      const resData = await res.json();
      return resData.url || null;
    } catch (err) {
      console.error("Image upload failed:", err);
      return null;
    }
  };

  const changeOptions = (e: ChangeEvent<HTMLInputElement>) => {
    setOption((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.name === "additionalPrice" ? Number(e.target.value) : e.target.value,
    }));
  };

  const handleAddOption = () => {
    if (!option.title) {
      toast.warning("Please enter an option title");
      return;
    }
    setOptions((prev) => [...prev, option]);
    setOption({ title: "", additionalPrice: 0 });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.title || !input.desc || !input.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      const url = await upload();
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          img: url || "/temporary/p1.png",
          ...input,
          price: Number(input.price),
          options,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to create product");
      } else {
        toast.success("Product created successfully!");
        router.push(`/product/${data.id}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-12 px-4 md:px-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 md:p-12">
        <div className="mb-8">
          <Link href="/menu" className="text-xs font-semibold text-gray-500 hover:text-red-500">
            &larr; Back to Menu
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2 tracking-tight">
            Add New Food Item
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Create a new dish for your restaurant menu with sizes and custom options.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* IMAGE UPLOAD BOX */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Food Image
            </label>
            <div className="flex items-center gap-4">
              <label
                htmlFor="file"
                className="cursor-pointer border-2 border-dashed border-gray-200 hover:border-red-400 bg-gray-50/50 hover:bg-red-50/30 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 transition w-full sm:w-60 text-center"
              >
                {preview ? (
                  <div className="relative w-28 h-28">
                    <Image
                      src={preview}
                      alt="Preview"
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <>
                    <span className="text-3xl">📷</span>
                    <span className="text-xs font-semibold text-gray-600">
                      Upload Dish Photo
                    </span>
                    <span className="text-[10px] text-gray-400">
                      PNG, JPG up to 5MB
                    </span>
                  </>
                )}
              </label>
              <input
                type="file"
                id="file"
                accept="image/*"
                onChange={handleChangeImg}
                className="hidden"
              />
            </div>
          </div>

          {/* TITLE & PRICE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={input.title}
                onChange={handleChange}
                required
                placeholder="e.g. Truffle Pizza"
                className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Base Price ($) *
              </label>
              <input
                type="number"
                step="0.01"
                name="price"
                value={input.price || ""}
                onChange={handleChange}
                required
                placeholder="24.99"
                className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>
          </div>

          {/* CATEGORY & DESCRIPTION */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Category *
            </label>
            <select
              name="catSlug"
              value={input.catSlug}
              onChange={handleChange}
              className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 text-sm bg-white cursor-pointer"
            >
              <option value="pizzas">Pizzas</option>
              <option value="burgers">Burgers</option>
              <option value="pastas">Pastas</option>
              <option value="drinks">Drinks</option>
              <option value="desserts">Desserts</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Description *
            </label>
            <textarea
              rows={3}
              name="desc"
              value={input.desc}
              onChange={handleChange}
              required
              placeholder="Describe the mouthwatering flavors, ingredients, and preparation of the dish..."
              className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 text-sm"
            />
          </div>

          {/* SIZES / OPTIONS BUILDER */}
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Custom Sizes / Add-ons (Optional)
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                name="title"
                value={option.title}
                onChange={changeOptions}
                placeholder="Option name (e.g. Medium, Extra Cheese)"
                className="flex-1 p-2.5 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 text-xs"
              />
              <input
                type="number"
                step="0.01"
                name="additionalPrice"
                value={option.additionalPrice || ""}
                onChange={changeOptions}
                placeholder="Additional Price ($)"
                className="w-full sm:w-44 p-2.5 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 text-xs"
              />
              <button
                type="button"
                onClick={handleAddOption}
                className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition"
              >
                + Add Option
              </button>
            </div>

            {/* OPTIONS PILLS */}
            {options.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {options.map((opt, i) => (
                  <span
                    key={i}
                    onClick={() => setOptions(options.filter((_, idx) => idx !== i))}
                    className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer hover:bg-red-100 transition"
                    title="Click to remove"
                  >
                    <span>{opt.title}</span>
                    <span className="font-bold">
                      {opt.additionalPrice > 0 ? `(+$${opt.additionalPrice})` : "(Free)"}
                    </span>
                    <span className="text-red-400 hover:text-red-700 ml-1">&times;</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 px-8 rounded-xl shadow-md shadow-red-500/25 transition duration-200 uppercase tracking-wider text-sm disabled:opacity-50 self-start"
          >
            {loading ? "Publishing Dish..." : "Publish to Menu &rarr;"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPage;
