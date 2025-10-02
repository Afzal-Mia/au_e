"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, []);

  async function handleDelete(id) {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setProducts(products.filter((p) => p._id !== id));
    } else {
      alert("Delete failed");
    }
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p._id} className="bg-white shadow rounded-lg p-6">
            <img
              src={p.imageUrl}
              alt={p.description}
              className="w-full h-48 object-cover rounded"
            />
            <p className="mt-3 text-gray-700">{p.description}</p>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => handleDelete(p._id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
              <button
                onClick={() => alert("Bought!")}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
