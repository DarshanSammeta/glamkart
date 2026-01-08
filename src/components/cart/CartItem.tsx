"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";

interface CartItemProps {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
  onRemove: (id: number) => void;
  onQuantityChange: (id: number, qty: number) => void;
}

export default function CartItem({
  id,
  title,
  price,
  quantity,
  image,
  onRemove,
  onQuantityChange,
}: CartItemProps) {
  return (
    <div className="flex items-center gap-4 border-b py-4">
      {/* Product Image */}
      <div className="relative w-24 h-24">
        <Image src={image} alt={title} fill className="object-contain" />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="text-gray-700 mt-1">₹{price}</p>

        {/* Quantity Selector */}
        <div className="flex items-center mt-2 gap-2">
          <button
            className="px-2 py-1 border rounded"
            onClick={() =>
              onQuantityChange(id, quantity > 1 ? quantity - 1 : 1)
            }
          >
            -
          </button>
          <span>{quantity}</span>
          <button
            className="px-2 py-1 border rounded"
            onClick={() => onQuantityChange(id, quantity + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* Remove */}
      <button
        className="text-red-500 hover:text-red-700"
        onClick={() => onRemove(id)}
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}
