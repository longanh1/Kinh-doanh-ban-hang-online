"use client";
import { useState, useEffect, use } from "react";
import { useSession, signIn } from "next-auth/react";
import { useCart } from "@/context/CartContext"; 
import Link from "next/link";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  
  const { data: session } = useSession();
  const { addToCart } = useCart(); 
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();

        if (res.ok && data.id) {
          // ✅ FIX: Ép kiểu đúng theo tên cột trong MySQL của Khoa
          setProduct({
            ...data,
            giaBan: Number(data.giaBan || 0),
            soLuongTon: Number(data.soLuongTon || 0),
            tenSanPham: data.tenSanPham || "Sản Phẩm không tên",
            hinhAnh: data.hinhAnh || data.albumAnh?.[0]?.duongDanAnh || "/images/products/placeholder.jpg"
          });
        }
      } catch (err) {
        console.error("Lỗi fetch chi tiết:", err);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="text-[var(--accent)] font-black uppercase animate-pulse tracking-[0.5em]">ĐANG TRIỆU HỒI Sản Phẩm...</div>
    </div>
  );
  
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white text-center">
      <h2 className="text-2xl font-bold uppercase italic text-red-500">Sản Phẩm không tồn tại</h2>
    </div>
  );

  // LOGIC TÍNH GIÁ SALE (Khớp với trang chủ)
  const originalPrice = product.giaBan;
  const salePrice = originalPrice * 0.85;
  const discountAmount = originalPrice - salePrice;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* ẢNH SẢN PHẨM */}
        <div className="product-card rounded-[40px] overflow-hidden border border-white/10 p-2 bg-black/20 self-start sticky top-32">
          <div className="absolute top-8 left-8 bg-red-600 text-white font-black px-4 py-2 rounded-xl z-10 shadow-2xl rotate-[-10deg]">
            SALE 15%
          </div>
          <img 
            src={product.hinhAnh} 
            className="w-full h-full object-cover rounded-[38px] hover:scale-105 transition duration-700" 
            alt={product.tenSanPham} 
          />
        </div>

        {/* THÔNG TIN CHI TIẾT */}
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <span className="text-[var(--accent)] font-black tracking-[0.3em] text-[10px] uppercase block mb-2">
              {product.danhMuc?.tenDanhMuc || "Trang sức cao cấp"}
            </span>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-tight !text-white">
              {product.tenSanPham}
            </h1>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-baseline gap-4">
              <div className="text-5xl font-black text-[var(--accent)] drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                {salePrice.toLocaleString()}đ
              </div>
              <div className="text-xl font-bold text-gray-500 line-through opacity-60">
                {originalPrice.toLocaleString()}đ
              </div>
            </div>

            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
              Tiết kiệm ngay {discountAmount.toLocaleString()} VNĐ duy nhất hôm nay
            </p>

            {/* ✅ FIX: Dùng soLuongTon thay cho stock */}
            <p className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 ${product.soLuongTon > 0 ? 'text-green-400' : 'text-red-500'}`}>
              <span className={`w-2 h-2 rounded-full ${product.soLuongTon > 0 ? 'bg-green-400' : 'bg-red-500'}`}></span>
              {product.soLuongTon > 0 ? `SỐ LƯỢNG TRONG KHO: ${product.soLuongTon}` : `TẠM HẾT HÀNG`}
            </p>
          </div>

          <p className="text-gray-400 text-sm border-l-2 border-[var(--accent)] pl-6 italic leading-relaxed">
            {product.moTa || "Chưa có mô tả cho sản phẩm này."}
          </p>

          <div className="pt-6">
            {/* Logic nút bấm: Còn hàng thì mới cho tương tác */}
            {product.soLuongTon > 0 ? (
              session ? (
                <button 
                  onClick={() => {
                    addToCart({ ...product, giaBan: salePrice, quantity: 1 });
                    alert(`💎 Khoa ơi! Đã thêm ${product.tenSanPham} vào giỏ hàng.`);
                  }}
                  className="w-full py-5 text-xl font-black bg-[var(--accent)] text-black rounded-2xl hover:scale-[1.02] transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)] uppercase"
                >
                  SỞ HỮU NGAY (GIẢM 15%)
                </button>
              ) : (
                <button onClick={() => signIn()} className="w-full py-5 border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black transition-all font-black uppercase rounded-2xl">
                  ĐĂNG NHẬP ĐỂ MUA GIÁ SALE
                </button>
              )
            ) : (
              <div className="p-8 border-2 border-red-900 bg-red-950/30 rounded-3xl text-center">
                <span className="text-red-500 font-black uppercase italic tracking-widest text-sm">Sản Phẩm đã tìm được chủ nhân</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}