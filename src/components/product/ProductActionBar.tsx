"use client";

export default function ProductActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow md:hidden">
      <div className="flex">
        <button className="w-1/2 bg-yellow-400 text-black py-4 font-semibold">
          ADD TO CART
        </button>
        <button className="w-1/2 bg-orange-500 text-white py-4 font-semibold">
          BUY NOW
        </button>
      </div>
    </div>
  );
}
