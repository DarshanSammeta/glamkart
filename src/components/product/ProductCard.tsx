import Image from "next/image";
import Link from "next/link";

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: number;
  slug: string;
};


export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`}>
      <div className="bg-white border rounded-sm hover:shadow-lg transition p-3 cursor-pointer">
        
        {/* Image */}
        <div className="relative w-full h-48 mb-3">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
          />
        </div>

        {/* Title */}
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <span className="bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">
            {product.rating} ★
          </span>
          <span className="text-xs text-gray-500">(1,245)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">
            ₹{product.price}
          </span>
          <span className="text-sm text-gray-400 line-through">
            ₹{product.price + 300}
          </span>
          <span className="text-sm text-green-600 font-medium">
            40% off
          </span>
        </div>
      </div>
    </Link>
  );
}
