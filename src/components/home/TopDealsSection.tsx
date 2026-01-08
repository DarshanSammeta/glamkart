import { topDeals } from "@/src/data/topDeals";
import TopDealCard from "./TopDealCard";

export default function TopDealsSection() {
  return (
    <section className="bg-white mt-4">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <h2 className="text-lg text-gray-800 font-semibold mb-4">Top Deals</h2>

        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {topDeals.map((item) => (
            <TopDealCard
              key={item.id}
              title={item.title}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
