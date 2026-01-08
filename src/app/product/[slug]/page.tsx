import Image from "next/image";
import { Star } from "lucide-react";
import ProductHeader from "@/src/components/product/ProductHeader";
import ProductActionBar from "@/src/components/product/ProductActionBar";

const product = {
  title: "Matte Lipstick – Rose Pink",
  price: 499,
  mrp: 799,
  rating: 4.5,
  reviews: 2456,
  image: "/products/lipstick.jpg",
  description:
    "Long-lasting matte lipstick with nourishing oils. Smudge-proof & lightweight.",
};

export default function ProductDetails({ slug }: { slug: string }) {
  const isLoggedIn = false; // UI only (later from auth)

  return (
    <>
      {/* Sticky Header */}
      <ProductHeader isLoggedIn={isLoggedIn} />

      <div className="max-w-7xl mx-auto p-4 grid md:grid-cols-2 gap-10 pb-24">

        {/* LEFT – Image */}
        <div className="bg-white border p-6 flex justify-center">
          <Image
            src={product.image}
            alt={product.title}
            width={350}
            height={350}
            className="object-contain"
          />
        </div>

        {/* RIGHT – Details */}
        <div>
          <h1 className="text-2xl font-semibold mb-2">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-green-600 text-white text-sm px-2 py-1 rounded flex items-center gap-1">
              {product.rating} <Star size={14} />
            </span>
            <span className="text-gray-500 text-sm">
              {product.reviews} Ratings
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold">₹{product.price}</span>
            <span className="line-through text-gray-400">₹{product.mrp}</span>
            <span className="text-green-600 font-semibold">38% off</span>
          </div>

          {/* Offers */}
          <div className="bg-green-50 p-3 rounded mb-4 text-sm">
            <p>✔ Bank Offer: 10% off on Credit Card</p>
            <p>✔ Free Delivery</p>
            <p>✔ 7-Day Replacement</p>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex gap-4 mb-6">
            <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 font-semibold w-1/2">
              ADD TO CART
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 font-semibold w-1/2">
              BUY NOW
            </button>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">
              Product Description
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bar */}
      <ProductActionBar />
    </>
  );
}
