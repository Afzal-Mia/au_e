"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between">
      <h1 className="text-xl font-bold">My Shop</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <Link href="/add-product" className="hover:text-gray-300">Add Product</Link>
        <Link href="/login-register" className="hover:text-gray-300">Login/Register</Link>
      </div>
    </nav>
  );
}
