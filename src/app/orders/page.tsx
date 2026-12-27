"use client";

import { OrderType } from "@/types/types";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { FormEvent, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { toast } from "react-toastify";

const getStatusBadge = (status: string) => {
  const s = status.toLowerCase();
  if (s.includes("delivered") || s.includes("paid") || s.includes("completed")) {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }
  if (s.includes("way") || s.includes("delivery") || s.includes("dispatched")) {
    return "bg-blue-50 text-blue-700 border-blue-200";
  }
  if (s.includes("progress") || s.includes("preparing")) {
    return "bg-amber-50 text-amber-700 border-amber-200";
  }
  return "bg-red-50 text-red-600 border-red-200";
};

const OrdersPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const { isLoading, error, data } = useQuery<OrderType[]>({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then((res) => res.json()),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => {
      return fetch(`/api/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(status),
      });
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Order status updated successfully!");
    },
    onError() {
      toast.error("Failed to update order status");
    },
  });

  if (isLoading || status === "loading") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 font-medium">Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-red-500 font-medium">An error occurred while fetching orders.</p>
      </div>
    );
  }

  const handleUpdate = (e: FormEvent<HTMLFormElement>, id: string) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const input = form[0] as HTMLInputElement;
    const newStatus = input.value;
    mutation.mutate({ id, status: newStatus });
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] py-10 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
            {session?.user.isAdmin ? "All Customer Orders" : "My Order History"}
          </h1>
          <p className="text-gray-500 text-xs md:text-sm mt-1">
            Track and view previous meal orders and payment statuses.
          </p>
        </div>
        {session?.user.isAdmin && (
          <span className="self-start sm:self-auto bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full border border-amber-200">
            Admin View
          </span>
        )}
      </div>

      {!data || data.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center max-w-md mx-auto shadow-sm">
          <div className="text-5xl mb-3">📦</div>
          <h2 className="text-lg font-bold text-gray-800">No orders found</h2>
          <p className="text-gray-500 text-xs mt-1">
            You haven&apos;t placed any orders yet. Treat yourself to something delicious!
          </p>
          <Link
            href="/menu"
            className="mt-4 inline-block bg-red-500 text-white font-bold text-xs px-6 py-2.5 rounded-full shadow-sm"
          >
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50/80 border-b border-gray-100 text-xs font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-4 px-6">Order ID</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6 hidden sm:table-cell">Products</th>
                  <th className="py-4 px-6">Status</th>
                  {session?.user.isAdmin && <th className="py-4 px-6">Update</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((item: OrderType) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    {/* ORDER ID */}
                    <td className="py-4 px-6 font-mono text-xs text-gray-600 font-semibold truncate max-w-[120px]">
                      #{item.id.slice(-6)}
                    </td>

                    {/* DATE */}
                    <td className="py-4 px-6 text-xs text-gray-600 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>

                    {/* PRICE */}
                    <td className="py-4 px-6 font-extrabold text-gray-900">
                      ${Number(item.price).toFixed(2)}
                    </td>

                    {/* PRODUCTS */}
                    <td className="py-4 px-6 hidden sm:table-cell text-xs text-gray-600 max-w-xs truncate">
                      {item.products && item.products.length > 0
                        ? item.products.map((p) => `${p.title} (x${p.quantity})`).join(", ")
                        : "N/A"}
                    </td>

                    {/* STATUS BADGE */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadge(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* ADMIN UPDATE FORM */}
                    {session?.user.isAdmin && (
                      <td className="py-4 px-6">
                        <form
                          className="flex items-center gap-2"
                          onSubmit={(e) => handleUpdate(e, item.id)}
                        >
                          <input
                            defaultValue={item.status}
                            className="p-1.5 ring-1 ring-gray-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-red-400 w-28 bg-white"
                            placeholder="Status..."
                          />
                          <button
                            type="submit"
                            className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-lg transition"
                            title="Save Status"
                          >
                            <Image src="/edit.png" alt="Edit" width={14} height={14} />
                          </button>
                        </form>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
