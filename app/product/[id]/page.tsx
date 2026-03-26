"use client";
import { useEffect, useState, use } from "react";
import { ApiService } from "../../../services/ApiService"; // Chú ý: lùi 3 cấp (../../../) để ra ngoài app
import { useCart } from "../../../context/CartContext";
import Link from "next/link";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  // 1. Giải mã Promise params để lấy ID sản phẩm
  const resolvedParams = use(params);
  const productId = Number(resolvedParams.id);

  const [product, setProduct] = useState<any>(null);
  const { addToCart } = useCart();

  // 2. Lấy dữ liệu sản phẩm từ Service dựa trên ID
  useEffect(() => {
    if (productId) {
      ApiService.getProductById(productId).then((data) => {
        setProduct(data);
      });
    }
  }, [productId]);

  // 3. Giao diện chờ khi chưa tải xong dữ liệu
  if (!product) {
    return (
      <div className="p-20 text-center text-black">
        <p className="animate-pulse">Đang tìm kiếm sản phẩm...</p>
        <Link href="/" className="text-blue-600 underline mt-4 inline-block">Quay lại trang chủ</Link>
      </div>
    );
  }

  // 4. Giao diện chi tiết sản phẩm
  return (
    <main className="p-6 md:p-10 max-w-6xl mx-auto min-h-screen text-black bg-white">
      <Link href="/" className="text-blue-600 mb-8 inline-flex items-center font-bold hover:translate-x-[-5px] transition-transform">
        ← Quay lại Cửa hàng
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4 bg-gray-50 p-6 md:p-12 rounded-[40px] shadow-sm">
        {/* Khối ảnh sản phẩm */}
        <div className="overflow-hidden rounded-3xl shadow-lg bg-white">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-auto object-cover hover:scale-105 transition duration-700"
          />
        </div>

        {/* Khối thông tin sản phẩm */}
        <div className="flex flex-col justify-center">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Sản phẩm cao cấp</span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-8">
            <p className="text-4xl font-bold text-red-600">
              {product.price.toLocaleString()} VNĐ
            </p>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Còn hàng</span>
          </div>

          <div className="border-t border-gray-200 pt-8 mb-10">
            <h3 className="font-bold text-gray-800 mb-3">Mô tả sản phẩm:</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description || "Sản phẩm được chế tác tinh xảo, chất liệu bền bỉ và phong cách thời thượng, phù hợp làm quà tặng hoặc sử dụng hàng ngày."}
            </p>
          </div>

          <button 
            onClick={() => {
              addToCart(product);
              alert("Đã thêm vào giỏ hàng!");
            }} 
            className="w-full bg-blue-700 text-white py-5 rounded-2xl font-black text-xl hover:bg-black shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            🛒 THÊM VÀO GIỎ HÀNG
          </button>
        </div>
      </div>
    </main>
  );
}