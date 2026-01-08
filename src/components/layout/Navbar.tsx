"use client";

import Link from "next/link";
import { ShoppingCart, User, Menu, X, Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const cartCount = 3; // dummy frontend

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-[999] transition-all duration-300 ${
          scrolled
            ? "bg-white text-gray-800 shadow"
            : "bg-[#242d966b] text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

          {/* LEFT: Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* CENTER: Logo */}
          <Link
            href="/"
            className={`text-xl font-bold italic ${
              scrolled ? "text-[#2874F0]" : "text-white"
            }`}
          >
            GlamKart
          </Link>

          {/* SEARCH (Desktop) */}
          <div className="hidden md:flex flex-1 mx-4 relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for products, brands & more"
              className="w-full px-4 py-2 rounded-sm text-black outline-none"
            />
            <Search className="absolute right-3 top-2.5 text-gray-500" size={18} />
          </div>

          {/* RIGHT: Login + Cart */}
          <div className="flex items-center gap-4">

            {/* Login Icon (Mobile) */}
            <Link href="/login" className="md:hidden">
              <User size={22} />
            </Link>

            {/* Login Button (Desktop) */}
            <Link
              href="/login"
              className={`hidden md:block px-6 py-1 font-semibold rounded-sm ${
                scrolled
                  ? "bg-[#2874F0] text-white"
                  : "bg-white text-[#2874F0]"
              }`}
            >
              Login
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[1000] bg-black/40">
          <div className="bg-white w-72 h-full p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-lg text-[#2874F0]">
                GlamKart
              </span>
              <button onClick={() => setMobileOpen(false)}>
                <X size={22} />
              </button>
            </div>

            {/* Mobile Search */}
            <div className="mb-4 relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for products..."
                className="w-full px-3 py-2 border rounded"
              />
              <Search className="absolute right-3 top-2 text-gray-500" size={18} />
            </div>

            <nav className="flex flex-col gap-4 text-gray-800">
              <Link href="/login">Login</Link>
              <Link href="/account">My Account</Link>
              <Link href="/cart" className="flex items-center gap-2">
                Cart
                {cartCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
