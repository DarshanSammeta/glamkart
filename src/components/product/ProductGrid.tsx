import ProductCard, { Product } from "./ProductCard";


const products: Product[] = [
  {
    id: 1,
    title: "Matte Lipstick – Rose Pink",
    price: 499,
    image: "/products/lipstick.jpg",
    rating: 4.5,
    slug: "matte-lipstick-rose-pink",
  },
  {
    id: 2,
    title: "Vitamin C Face Serum",
    price: 699,
    image: "/products/serum.jpg",
    rating: 4.3,
    slug: "vitamin-c-face-serum",
  },
  {
    id: 3,
    title: "Hydrating Face Cream",
    price: 599,
    image: "/products/cream.jpg",
    rating: 4.6,
    slug: "hydrating-face-cream",
  },
  {
    id: 4,
    title: "Herbal Shampoo",
    price: 399,
    image: "/products/shampoo.jpg",
    rating: 4.2,
    slug: "herbal-shampoo",
  },
];

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
