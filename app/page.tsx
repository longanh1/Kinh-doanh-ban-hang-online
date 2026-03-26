"use client";
import { useEffect, useState } from "react";
import { ApiService } from "@/services/ApiService";
import { Product } from "@/models/Product";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const { addToCart, totalItems } = useCart();

  // Mỗi khi searchTerm thay đổi, gọi lại API để lọc
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      setLoading(true);
      const data = await ApiService.getAllProducts(searchTerm);
      setProducts(data);
      setLoading(false);
    }, 500); // Đợi người dùng gõ xong 0.5s mới tìm để máy không bị lag

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-black">
      {/* HEADER */}
      <header className="max-w-7xl mx-auto mb-8 bg-white p-6 rounded-[30px] shadow-sm flex justify-between items-center border border-gray-100">
        <h1 className="text-3xl font-black italic text-blue-800 tracking-tighter">VICTUS JEWELRY</h1>
        <Link href="/cart" className="relative p-4 bg-gray-100 rounded-2xl hover:bg-blue-50 transition">
          <span className="text-xl">🛒</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">{totalItems}</span>
          )}
        </Link>
      </header>

      {/* THANH TÌM KIẾM SANG TRỌNG */}
      <div className="max-w-7xl mx-auto mb-12 flex justify-center">
        <div className="relative w-full max-w-2xl group">
          <input 
            type="text" 
            placeholder="Tìm kiếm nhẫn, dây chuyền, ngọc trai..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-5 pl-14 bg-white rounded-3xl shadow-xl shadow-blue-100/20 border-none outline-none focus:ring-2 focus:ring-blue-600 transition-all text-lg font-medium"
          />
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl grayscale group-focus-within:grayscale-0 transition">🔍</span>
          {searchTerm && (
             <button onClick={() => setSearchTerm("")} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black font-bold">✕</button>
          )}
        </div>
      </div>

      {/* HIỂN THỊ DANH SÁCH */}
      {loading ? (
        <div className="text-center py-20 font-bold animate-pulse text-blue-800">Đang tìm trong kho Victus...</div>
      ) : (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <div key={p.id} className="bg-white rounded-[35px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 group">
              <Link href={`/product/${p.id}`}>
                <div className="h-64 overflow-hidden">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                </div>
              </Link>
              <div className="p-6">
                <h2 className="font-bold text-gray-800 text-lg mb-4 truncate">{p.title}</h2>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-red-600">{Number(p.price).toLocaleString()}đ</span>
                  <button onClick={() => { addToCart(p); alert("Đã thêm!"); }} className="bg-blue-700 text-white w-10 h-10 rounded-xl font-bold">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[40px] max-w-7xl mx-auto">
          <p className="text-gray-400 italic">Không tìm thấy sản phẩm nào khớp với "{searchTerm}"</p>
        </div>
      )}
    </main>
  );
}