"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const DeleteButton = ({ id }: { id: string }) => {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return null;
  }

  if (status === "unauthenticated" || !session?.user.isAdmin) {
    return null;
  }

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    if (res.status === 200) {
      router.push("/menu");
      toast.success("The product has been deleted!");
    } else {
      const data = await res.json();
      toast.error(data.message || "Failed to delete product");
    }
  };

  return (
    <button
      className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-full transition shadow-sm border border-red-200 flex items-center justify-center"
      onClick={handleDelete}
      title="Delete Product (Admin)"
    >
      <Image src="/delete.png" alt="Delete" width={18} height={18} />
    </button>
  );
};

export default DeleteButton;
