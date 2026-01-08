const categories = [
  "Makeup",
  "Skincare",
  "Haircare",
  "Fragrance",
  "Tools",
  "Men",
  "Offers",
];

export default function CategoryBar() {
  return (
    <div className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex text-gray-800 justify-between px-4 py-3 text-sm font-medium">
        {categories.map((cat) => (
          <span
            key={cat}
            className="cursor-pointer hover:text-[#E91E63]"
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}
