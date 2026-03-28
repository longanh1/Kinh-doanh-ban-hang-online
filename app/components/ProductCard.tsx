"use client";
import Link from "next/link";

export default function ProductCard({ product }: { product: any }) {
  // Kiểm tra trạng thái hết hàng
  const isOutOfStock = product.stock <= 0;

  return (
    <Link 
      href={isOutOfStock ? "#" : `/product/${product.id}`} 
      className={`group ${isOutOfStock ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <div className={`relative bg-white p-6 rounded-[40px] border border-gray-100 shadow-xl transition-all duration-500 flex flex-col items-center text-center h-full ${
        isOutOfStock ? "opacity-60 grayscale" : "hover:shadow-2xl hover:-translate-y-2"
      }`}>
        
        {/* NHÃN HẾT HÀNG (Chỉ hiện khi stock = 0) */}
        {isOutOfStock && (
          <div className="absolute top-10 z-10 bg-red-600 text-white px-6 py-2 rounded-full font-black uppercase italic text-xs shadow-lg rotate-[-10deg]">
            Tạm hết hàng
          </div>
        )}

        {/* Ảnh sản phẩm */}
        <div className="w-full h-64 relative mb-6 overflow-hidden rounded-3xl bg-gray-50 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.title}
            className="w-4/5 h-4/5 object-contain transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Thông tin sản phẩm */}
        <p className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-400 mb-2">
          {product.category}
        </p>
        <h3 className="text-lg font-black italic tracking-tighter uppercase mb-3 line-clamp-1">
          {product.title}
        </h3>
        
        <div className="flex flex-col items-center gap-1">
          <p className="text-xl font-black text-blue-700 tracking-tighter italic">
            {Number(product.price).toLocaleString()}đ
          </p>
          
          {/* HIỂN THỊ SỐ LƯỢNG THỰC TẾ TRONG KHO */}
          <p className={`text-[9px] font-bold uppercase tracking-widest ${
            product.stock > 5 ? "text-green-500" : "text-orange-500"
          }`}>
            {product.stock > 0 ? `Chỉ còn: ${product.stock} Sản Phẩm` : "Hẹn gặp lại quý khách"}
          </p>
        </div>

        {/* Nút bấm trang trí thay đổi theo trạng thái */}
        <div className={`mt-6 h-1 rounded-full transition-all duration-500 ${
          isOutOfStock ? "w-32 bg-red-200" : "w-12 bg-black opacity-10 group-hover:w-24 group-hover:opacity-100"
        }`}></div>
      </div>
    </Link>
  );
}