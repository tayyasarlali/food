"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 text-white bg-red-600 shadow-md">
      <h1 className="text-xl font-bold">Tasty Recipes</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-yellow-300">Home</Link>
        <Link href="/recipes" className="hover:text-yellow-300">Recipes</Link>
        <Link href="/about" className="hover:text-yellow-300">About</Link>
        <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
      </div>
    </nav>
  );
}
