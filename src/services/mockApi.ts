export const mockProducts = [
  {
    id: 1,
    title: "Matte Lipstick – Rose Pink",
    price: 499,
    image: "/products/lipstick.jpg",
    rating: 4.5,
    slug: "matte-lipstick-rose-pink",
    category_id: 1,
  },
  {
    id: 2,
    title: "Vitamin C Face Serum",
    price: 699,
    image: "/products/serum.jpg",
    rating: 4.3,
    slug: "vitamin-c-face-serum",
    category_id: 2,
  },
  {
    id: 3,
    title: "Hydrating Face Cream",
    price: 599,
    image: "/products/cream.jpg",
    rating: 4.6,
    slug: "hydrating-face-cream",
    category_id: 2,
  },
  {
    id: 4,
    title: "Herbal Shampoo",
    price: 399,
    image: "/products/shampoo.jpg",
    rating: 4.2,
    slug: "herbal-shampoo",
    category_id: 3,
  },
  {
    id: 5,
    title: "Perfume – Sweet Rose",
    price: 799,
    image: "/products/perfume.jpg",
    rating: 4.7,
    slug: "perfume-sweet-rose",
    category_id: 4,
  },
];

export const fetchMockProducts = async (categoryId?: number) => {
  return new Promise<typeof mockProducts>((resolve) => {
    setTimeout(() => {
      if (categoryId) {
        resolve(mockProducts.filter((p) => p.category_id === categoryId));
      } else {
        resolve(mockProducts);
      }
    }, 500); // simulate network delay
  });
};
