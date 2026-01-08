"use client";

import { useEffect, useState } from "react";
import ProductCard from "../product/ProductCard";
import { fetchMockProducts } from "@/src/services/mockApi";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: number;
  slug: string;
  category_id?: number;
}

export default function ProductSection({
  title,
  selectedCategory,
}: {
  title: string;
  selectedCategory?: number;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const data = await fetchMockProducts(selectedCategory);
      setProducts(data);
      setLoading(false);
    };
    getProducts();
  }, [selectedCategory]);

  if (loading) return <div>Loading...</div>;
  if (!products.length) return <div>No products found.</div>;

  return (
    <section className="my-6">
      <h2 className="text-lg text-gray-800 font-semibold mb-3">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
