"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Link from 'next/link';

export default function ProductSlider({ products }: { products: any[] }) {
  return (
    <div className="py-10 bg-black/50 backdrop-blur-md rounded-[40px] border border-white/5 my-10 px-6">
      <h2 className="text-[10px] font-black tracking-[0.5em] text-[var(--accent)] uppercase mb-8 text-center animate-pulse">
        Đừng bỏ qua Sản Phẩm HOT
      </h2>
      
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        autoplay={{ delay: 3000 }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="luxury-swiper"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <Link href={`/product/${product.id}`} className="group block">
              <div className="product-card bg-white/5 p-3 rounded-[30px] border border-white/10 transition-all group-hover:border-[var(--accent)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[25px]">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition duration-700"
                  />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-[11px] font-bold text-white uppercase truncate">{product.title}</h3>
                  <p className="text-[var(--accent)] font-black mt-1">
                    {Number(product.price).toLocaleString()}đ
                  </p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}