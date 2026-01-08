"use client";

import Image from "next/image";
import { useState } from "react";

interface Category {
  id: number;
  name: string;
  image: string;
  type: number;
}

interface Props {
  onSelectCategory: (categoryId: number | undefined) => void;
}

export default function CategoryCards({ onSelectCategory }: Props) {
  const categories: Category[] = [
    { id: 1, name: "Makeup", image: "/categories/makeup.jpg", type: 1 },
    { id: 2, name: "Skincare", image: "/categories/skincare.jpg", type: 2 },
    { id: 3, name: "Haircare", image: "/categories/haircare.jpg", type: 3 },
    { id: 4, name: "Fragrances", image: "/categories/fragrance.jpg", type: 1 },
    { id: 5, name: "Tools", image: "/categories/tools.jpg", type: 3 },
  ];

  const [activeCategory, setActiveCategory] = useState<number | undefined>(undefined);

  const handleClick = (id: number) => {
    const newId = id === activeCategory ? undefined : id; // toggle category
    setActiveCategory(newId);
    onSelectCategory(newId);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Square cards */}
      <div className="flex gap-4 overflow-x-auto py-2">
        {categories.filter((c) => c.type === 1).map((cat) => (
          <div
            key={cat.id}
            className={`flex-shrink-0 w-32 h-32 relative rounded overflow-hidden shadow cursor-pointer hover:scale-105 transition
              ${activeCategory === cat.id ? "ring-2 ring-orange-500" : ""}`}
            onClick={() => handleClick(cat.id)}
          >
            <Image src={cat.image} alt={cat.name} fill className="object-cover" />
            <div className="absolute bottom-0 w-full bg-black bg-opacity-50 text-white text-center py-1">{cat.name}</div>
          </div>
        ))}
      </div>

      {/* Banner wide cards */}
      <div className="flex gap-4 overflow-x-auto py-2">
        {categories.filter((c) => c.type === 2).map((cat) => (
          <div
            key={cat.id}
            className={`flex-shrink-0 w-80 h-40 relative rounded overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition
              ${activeCategory === cat.id ? "ring-2 ring-orange-500" : ""}`}
            onClick={() => handleClick(cat.id)}
          >
            <Image src={cat.image} alt={cat.name} fill className="object-cover" />
            <div className="absolute bottom-0 left-0 p-2 bg-orange-600 text-white font-semibold rounded-tr">{cat.name}</div>
          </div>
        ))}
      </div>

      {/* Circular cards */}
      <div className="flex gap-4 overflow-x-auto py-2">
        {categories.filter((c) => c.type === 3).map((cat) => (
          <div
            key={cat.id}
            className={`flex-shrink-0 w-24 h-24 relative rounded-full overflow-hidden shadow cursor-pointer hover:scale-110 transition
              ${activeCategory === cat.id ? "ring-2 ring-orange-500" : ""}`}
            onClick={() => handleClick(cat.id)}
          >
            <Image src={cat.image} alt={cat.name} fill className="object-cover" />
            <div className="absolute bottom-0 w-full bg-black bg-opacity-50 text-xs text-center py-1 rounded-b-full">{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
