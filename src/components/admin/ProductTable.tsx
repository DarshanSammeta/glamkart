"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export default function ProductTable() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Matte Lipstick – Rose Pink", price: 499, stock: 25, category: "Makeup" },
    { id: 2, name: "Vitamin C Face Serum", price: 699, stock: 15, category: "Skincare" },
  ]);

  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="bg-white p-4 rounded shadow overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Products</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Stock</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td className="p-2 border">{product.id}</td>
              <td className="p-2 border">{product.name}</td>
              <td className="p-2 border">₹{product.price}</td>
              <td className="p-2 border">{product.stock}</td>
              <td className="p-2 border">{product.category}</td>
              <td className="p-2 border flex gap-2">
                <button className="text-blue-500 hover:text-blue-700">
                  <Pencil size={16} />
                </button>
                <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700">
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
