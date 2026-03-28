"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function HomePage() {
  const { data: session } = useSession();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["Tất cả", "Nhẫn", "Dây chuyền", "Vòng tay", "Khuyên tai", "Đồng hồ", "Bộ trang sức"];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // ✅ FIX 1: Đổi đường dẫn API khớp với thư mục /api/products của Khoa
        const res = await fetch("/api/products"); 
        const data = await res.json();
        
        // ✅ FIX 2: Đảm bảo data luôn là mảng, nếu lỗi thì set mảng rỗng
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Lỗi lấy sản phẩm trang chủ:", error);
        setProducts([]); // Fallback an toàn
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ✅ FIX 3: Dùng safeProducts để bảo vệ các hàm filter/sort/spread
  const safeProducts = Array.isArray(products) ? products : [];

  const filteredProducts = safeProducts.filter((p: any) => {
    const matchesCategory = selectedCategory === "Tất cả" || p.danhMuc?.tenDanhMuc === selectedCategory;
    const matchesSearch = p.tenSanPham?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // ✅ FIX 4: Sửa lỗi spread operator khi products chưa load xong
  const hotProducts = safeProducts.length > 0 
    ? [...safeProducts].sort((a: any, b: any) => b.giaBan - a.giaBan).slice(0, 6)
    : [];

  const getSalePrice = (price: number) => price * 0.85;

  return (
    <main className="min-h-screen p-10 bg-white"> 
      
      {/* 1. SLIDER SẢN PHẨM HOT */}
      {!loading && hotProducts.length > 0 && (
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] flex-1 bg-gray-300"></div>
            <h2 className="text-[12px] font-black tracking-[0.6em] text-black uppercase italic">
              Đặc quyền ưu đãi - Giảm 15% tất cả Sản Phẩm
            </h2>
            <div className="h-[1px] flex-1 bg-gray-300"></div>
          </div>

          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500 }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="luxury-swiper !pb-12"
          >
            {hotProducts.map((product: any) => (
              <SwiperSlide key={`hot-${product.id}`}>
                <Link href={`/product/${product.id}`}>
                  <div className="relative group cursor-pointer overflow-hidden rounded-[30px] border border-gray-100 bg-[#111] p-6 h-full transition-all hover:border-[var(--accent)] shadow-2xl">
                    <div className="absolute top-4 right-4 bg-red-600 text-white text-[8px] font-black px-3 py-1 rounded-full z-10">
                      SALE 15%
                    </div>
                    {/* ✅ Ưu tiên hinhAnh, nếu không có mới lấy albumAnh */}
                    <img 
                      src={product.hinhAnh || product.albumAnh?.[0]?.duongDanAnh || "/images/placeholder.jpg"} 
                      className="w-full h-56 object-contain mb-6 transition-transform duration-1000 group-hover:scale-110" 
                      alt={product.tenSanPham}
                    />
                    <div className="text-center">
                      <h3 className="text-white font-bold uppercase text-xs truncate mb-2">{product.tenSanPham}</h3>
                      <div className="flex flex-col items-center">
                        <span className="text-gray-500 text-[10px] line-through opacity-40">
                          {Number(product.giaBan).toLocaleString()}đ
                        </span>
                        <span className="text-[var(--accent)] font-black italic text-lg">
                          {getSalePrice(Number(product.giaBan)).toLocaleString()}đ
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* 2. TÌM KIẾM */}
      <div className="flex justify-center mb-10">
        <div className="relative w-full max-w-2xl group">
          <input 
            type="text" 
            placeholder="Tìm nhẫn kim cương, dây chuyền..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-6 pl-14 bg-black border-none rounded-[30px] text-white focus:ring-2 focus:ring-[var(--accent)] outline-none transition-all shadow-2xl font-bold"
          />
          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl opacity-50 text-white">🔍</span>
        </div>
      </div>

      {/* 3. DANH MỤC */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat) => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-8 py-3 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] transition-all active:scale-95 shadow-md border ${
              selectedCategory === cat 
              ? "bg-black text-[var(--accent)] border-black" 
              : "bg-white text-black border-gray-200 hover:border-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. LƯỚI SẢN PHẨM */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product: any) => (
            <div key={product.id} className="group relative min-h-[460px]">
              <Link href={`/product/${product.id}`} className="block no-underline">
                <div className="product-card cursor-pointer transition-all duration-500 hover:-translate-y-2">
                   <div className="p-6 border border-gray-100 rounded-[40px] text-center bg-white shadow-xl relative overflow-hidden transition-all">
                      
                      <div className="absolute top-4 left-4 -rotate-12 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-lg z-20">
                        -15%
                      </div>
                      
                      <img 
                        src={product.hinhAnh || product.albumAnh?.[0]?.duongDanAnh || "/images/placeholder.jpg"} 
                        className="w-full h-40 object-contain mb-4 transition-transform duration-700 group-hover:scale-110" 
                        alt={product.tenSanPham}
                      />

                      <p className="text-[9px] text-gray-400 font-bold tracking-widest uppercase mb-1">{product.danhMuc?.tenDanhMuc}</p>
                      
                      <h3 className="text-black font-black italic uppercase tracking-tighter line-clamp-1 text-sm group-hover:text-[var(--accent)] transition-colors">
                        {product.tenSanPham}
                      </h3>
                      
                      <div className="mt-3 flex flex-col items-center justify-center min-h-[60px] border-t border-gray-100 pt-3">
                        <p className="text-gray-400 text-[10px] line-through italic opacity-70">
                          {Number(product.giaBan).toLocaleString()}đ
                        </p>
                        <p className="text-[var(--accent)] font-black text-xl italic tracking-tighter">
                          {getSalePrice(Number(product.giaBan)).toLocaleString()}đ
                        </p>
                      </div>

                      <div className="mt-2 text-[8px] text-gray-400 tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        Sở hữu sự sang trọng
                      </div>
                   </div>
                </div>
              </Link>
              
              {session && (
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    const finalPrice = getSalePrice(Number(product.giaBan));
                    addToCart({ 
                      ...product, 
                      giaBan: finalPrice,
                      soLuongTon: product.soLuongTon,
                      quantity: 1 
                    });
                    alert(`💎 Khoa ơi! Đã thêm ${product.tenSanPham} vào giỏ.`);
                  }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black text-[var(--accent)] border border-black font-black text-[10px] px-8 py-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95 shadow-xl z-10 uppercase tracking-widest"
                >
                  MUA GIÁ SALE
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20">
             {loading ? (
               <p className="text-black font-black animate-pulse tracking-[0.5em] uppercase">ĐANG KIỂM KHO...</p>
             ) : (
               <p className="text-gray-500 font-black italic uppercase tracking-widest">KHÔNG TÌM THẤY Sản Phẩm NÀO...</p>
             )}
          </div>
        )}
      </div>
    </main>
  );
}