"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, totalPrice, clearCart, totalItems } = useCart();

  return (
    <main className="min-h-screen bg-[#fcfcfc] text-black p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-blue-700 font-bold mb-10 inline-flex items-center hover:-translate-x-2 transition-transform">
          ← Tiếp tục mua sắm trang sức
        </Link>
        
        <div className="flex justify-between items-end mb-12">
          <h1 className="text-5xl font-black italic tracking-tighter">GIỎ HÀNG</h1>
          <p className="text-gray-400 font-bold underline">{totalItems} món đồ</p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white p-20 rounded-[40px] text-center shadow-sm border border-dashed border-gray-200">
            <p className="text-gray-400 text-xl mb-8">Bạn chưa chọn món đồ nào...</p>
            <Link href="/" className="bg-black text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition">MUA NGAY</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-[30px] shadow-sm flex items-center gap-6 border border-gray-50">
                  <img src={item.image} className="w-24 h-24 object-cover rounded-2xl shadow-md" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                    <p className="text-red-600 font-black text-lg">{item.price.toLocaleString()}đ <span className="text-gray-400 font-normal text-sm">x {item.quantity}</span></p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="w-12 h-12 flex items-center justify-center bg-red-50 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-colors font-bold"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-blue-100 border border-blue-50">
              <div className="flex justify-between items-center mb-8 pb-8 border-b border-gray-100">
                <span className="text-gray-400 font-bold uppercase tracking-widest">Tổng thanh toán:</span>
                <span className="text-4xl font-black text-blue-800">{totalPrice.toLocaleString()} VNĐ</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => clearCart()}
                  className="py-5 rounded-2xl font-bold text-gray-400 hover:text-red-500 transition-colors"
                >
                  Xóa tất cả
                </button>
                <button 
                  onClick={() => { alert("Đơn hàng Victus đã được gửi đến MySQL!"); clearCart(); }}
                  className="bg-blue-700 text-white py-5 rounded-3xl font-black text-xl hover:bg-black transition-all shadow-xl active:scale-95"
                >
                  THANH TOÁN →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}