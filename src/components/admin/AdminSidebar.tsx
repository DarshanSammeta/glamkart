"use client";

import Link from "next/link";
import { Home, Box, Users, ClipboardList } from "lucide-react";

export default function AdminSidebar() {
  return (
    <div className="bg-white shadow h-screen w-64 p-4 flex flex-col gap-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <Link href="/admin" className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
        <Home size={18} /> Dashboard
      </Link>
      <Link href="/admin/products" className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
        <Box size={18} /> Products
      </Link>
      <Link href="/admin/orders" className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
        <ClipboardList size={18} /> Orders
      </Link>
      <Link href="/admin/users" className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
        <Users size={18} /> Users
      </Link>
    </div>
  );
}
