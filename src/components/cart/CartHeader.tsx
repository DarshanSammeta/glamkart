"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CartHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center gap-4 px-4 py-3">

        {/* Back Button */}
        <Link
          href="/"
          className="flex items-center gap-1 text-[#2874F0] font-medium"
        >
          <ArrowLeft size={20} />
          Home
        </Link>

        {/* Title */}
        <h1 className="text-lg font-semibold text-gray-800">
          My Cart
        </h1>
      </div>
    </header>
  );
}
