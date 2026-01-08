"use client";

import { useState } from "react";
import MainLayout from "@/src/components/layout/MainLayout";
import BannerSlider from "@/src/components/home/Banner";
import CategoryCards from "@/src/components/home/CategoryCards";
import ProductSection from "@/src/components/home/ProductSection";
import TopDealsSection from "../components/home/TopDealsSection";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);

  return (
    <MainLayout>
      <BannerSlider />
      <TopDealsSection />
      <div className="max-w-7xl mx-auto p-4 space-y-8">
        {/* Category filter */}
        {/* <CategoryCards onSelectCategory={setSelectedCategory} /> */}

        {/* Product sections dynamically filtered */}
        <ProductSection title="Trending Products" selectedCategory={selectedCategory} />
        <ProductSection title="Best Offers" selectedCategory={selectedCategory} />
        <ProductSection title="New Arrivals" selectedCategory={selectedCategory} />
      </div>
    </MainLayout>
  );
}
