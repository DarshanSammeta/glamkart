"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";

const banners = [
  { id: 1, image: "/banners/banner1.jpg", alt: "Makeup Sale" },
  { id: 2, image: "/banners/banner2.jpg", alt: "Skincare Offers" },
  { id: 3, image: "/banners/banner3.jpg", alt: "Beauty Essentials" },
];

export default function BannerSlider() {
  return (
    <div className="bg-white flex justify-center">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation
        loop
        className="w-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id} className="flex justify-center">
            <div className="relative w-full h-[124px] sm:h-[160px] md:h-[200px]">
              <Image
                src={banner.image}
                alt={banner.alt}
                fill
                priority
                className="object-cover rounded-lg"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
