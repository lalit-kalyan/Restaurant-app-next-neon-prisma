"use client";

import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const LoginPage = () => {
  const { status } = useSession();
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!phone || !password) {
      setError("Please enter both phone number and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        phone,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
      } else {
        toast.success("Logged in successfully!");
        router.push("/");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to sign in. Please try again.");
      toast.error("Failed to sign in.");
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
          <h1 className="font-bold text-2xl xl:text-3xl text-gray-800">Welcome Back</h1>
          <p className="text-sm text-gray-500">
            Log into your account with your mobile number and password
          </p>

          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm border border-red-200">
              {error}
            </div>
          )}

          {/* CREDENTIALS LOGIN FORM */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Mobile Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError("");
                }}
                placeholder="Enter your phone number"
                required
                className="p-2.5 ring-1 ring-gray-300 rounded-md outline-none focus:ring-2 focus:ring-red-400 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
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
              {loading ? "Signing in..." : "Log In"}
            </button>
          </form>

          {/* DIVIDER */}
          <div className="flex items-center gap-2 my-1">
            <div className="h-[1px] bg-gray-200 flex-1"></div>
            <span className="text-xs text-gray-400 uppercase">Or continue with</span>
            <div className="h-[1px] bg-gray-200 flex-1"></div>
          </div>

          {/* SOCIAL LOGIN */}
          <button
            type="button"
            className="flex items-center justify-center gap-4 p-2.5 ring-1 ring-gray-300 hover:bg-gray-50 rounded-md transition text-sm text-gray-700"
            onClick={() => signIn("google")}
          >
            <Image
              src="/google.png"
              alt="Google"
              width={20}
              height={20}
              className="object-contain"
            />
            <span>Sign in with Google</span>
          </button>

          <p className="text-sm text-center text-gray-500 mt-2">
            Don&apos;t have an account?{" "}
            <Link className="text-red-500 hover:underline font-medium" href="/register">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

