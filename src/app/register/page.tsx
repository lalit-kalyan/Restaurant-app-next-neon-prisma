"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const { status } = useSession();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        toast.error(data.message || "Registration failed");
      } else {
        toast.success("Account created successfully! Please login.");
        router.push("/login");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return <p className="p-4 text-center">Loading...</p>;
  }

  return (
    <div className="p-4 min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex items-center justify-center my-6">
      {/* BOX */}
      <div className="shadow-2xl rounded-md flex flex-col md:flex-row md:w-full lg:w-[70%] xl:w-[60%] overflow-hidden border border-gray-100">
        {/* IMAGE CONTAINER */}
        <div className="relative h-48 md:h-auto md:w-1/2">
          <Image src="/loginBg.png" alt="" fill className="object-cover" />
        </div>

        {/* FORM CONTAINER */}
        <div className="p-6 md:p-10 flex flex-col gap-4 md:w-1/2 bg-white">
          <h1 className="font-bold text-2xl xl:text-3xl text-gray-800">
            Create an Account
          </h1>
          <p className="text-sm text-gray-500">
            Join us to order your favorite food easily!
          </p>

          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="p-2.5 ring-1 ring-gray-300 rounded-md outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="p-2.5 ring-1 ring-gray-300 rounded-md outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Mobile Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                required
                className="p-2.5 ring-1 ring-gray-300 rounded-md outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="p-2.5 ring-1 ring-gray-300 rounded-md outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="p-2.5 ring-1 ring-gray-300 rounded-md outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 bg-red-500 hover:bg-red-600 text-white font-medium py-2.5 rounded-md transition duration-200 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-2">
            Already have an account?{" "}
            <Link className="text-red-500 hover:underline font-medium" href="/login">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

