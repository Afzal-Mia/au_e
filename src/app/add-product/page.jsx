"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function AddProduct() {
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ imageUrl, description }),
    });

    if (res.ok) {
      alert("Product added!");
      setImageUrl("");
      setDescription("");
    } else {
      alert("Failed to add");
    }
  }

  return (
    <main>
      <Navbar />
      <div className="max-w-lg mx-auto mt-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 shadow rounded-lg space-y-4"
        >
          <input
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Add Product
          </button>
        </form>
      </div>
    </main>
  );
}
