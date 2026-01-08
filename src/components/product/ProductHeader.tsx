"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingCart, User } from "lucide-react";

export default function ProductHeader({ isLoggedIn = false }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        
        {/* Left */}
        <Link href="/" className="flex items-center gap-2 text-[#2874F0]">
          <ArrowLeft size={20} />
          <span className="font-semibold">Back</span>
        </Link>

        {/* Right */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link href="/account">
                <User size={20} />
              </Link>
              <Link href="/cart">
                <ShoppingCart size={20} />
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="text-[#2874F0] font-semibold"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
