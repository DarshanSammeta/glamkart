import Image from "next/image";

interface Props {
  title: string;
  price: string;
  image: string;
}

export default function TopDealCard({ title, price, image }: Props) {
  return (
    <div className="min-w-[180px] bg-white rounded shadow-sm hover:shadow-md transition p-3 text-center cursor-pointer">
      <div className="relative w-full h-36 mb-2">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain"
        />
      </div>

      <h3 className="text-sm font-medium text-gray-800 truncate">{title}</h3>
      <p className="text-sm text-green-600 font-semibold">{price}</p>
    </div>
  );
}
