"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"; // ✅ FIX 1: Đổi route thành useRouter
import { useCart } from "@/context/CartContext";
import confetti from "canvas-confetti";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const { cart, totalPrice, clearCart } = useCart();
  const router = useRouter(); // ✅ FIX 2: Đổi route() thành useRouter()
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    hoTen: "",
    address: "",
    soDienThoai: "",
    payment: "BANK_TRANSFER"
  });

  // ✅ FIX 3: Tự động điền tên từ session.user (Theo chuẩn NextAuth đã fix)
  // ✅ Bản fix cho trang Checkout (Frontend)
useEffect(() => {
  // Thêm kiểm tra session?.user để tránh lỗi 'possibly undefined'
  if (session?.user?.name) {
    setForm((prev) => ({ 
      ...prev, 
      // ✅ Cách sửa an toàn nhất cho TypeScript
hoTen: session?.user?.name ?? ""// Thêm || "" để ép kiểu về string 100%
    }));
  }
}, [session]);

  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-xl font-black uppercase italic tracking-widest animate-pulse text-[var(--accent)]">
          Vui lòng đăng nhập để sở hữu Sản Phẩm!
        </h1>
      </div>
    );
  }

  const handleConfirmOrder = async () => {
    if (!cart || cart.length === 0) return alert("Giỏ hàng rỗng!");
    if (!form.address || !form.soDienThoai) return alert("Khoa điền nốt địa chỉ và số điện thoại nhé!");

    // ✅ KIỂM TRA TỒN KHO
    for (const item of cart) {
      if (item.quantity > item.soLuongTon) {
        alert(`⚠️ Sản Phẩm "${item.tenSanPham}" chỉ còn ${item.soLuongTon} món.\nKhoa vui lòng điều chỉnh lại số lượng nhé!`);
        return; 
      }
    }

    setLoading(true);
    try {
      // ✅ Sửa lại đoạn body trong fetch để khớp với API 20 bảng
const res = await fetch("/api/don-hang/checkout", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    cart: cart, 
    tongTien: totalPrice,
    diaChi: form.address,
    soDienThoai: form.soDienThoai,
    phuongThuc: form.payment, // API đang đợi 'phuongThuc', không phải 'paymentMethod'
  }),
});

      const data = await res.json();

      if (res.ok) {
        confetti({
          particleCount: 200,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#FFFFFF', '#000000']
        });

        alert(`💎 Sản Phẩm ĐÃ THUỘC VỀ KHOA!\nĐơn hàng #${data.orderId} đã được xác nhận.`);
        clearCart(); 
        router.push("/orders"); 
      } else {
        alert(data.error || "Lỗi từ phía Server");
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
      alert("Lỗi kết nối Server!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-20 text-black font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-[60px] shadow-2xl overflow-hidden border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          <div className="p-10 md:p-20 border-r border-gray-100">
            <div className="mb-12">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Thanh toán</h2>
              <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Xác nhận thông tin giao nhận</p>
            </div>

            <div className="space-y-6">
              <input 
                required value={form.hoTen} placeholder="Họ và tên"
                className="w-full p-5 bg-gray-50 rounded-3xl border-none focus:ring-2 focus:ring-black outline-none font-bold"
                onChange={e => setForm({...form, hoTen: e.target.value})}
              />
              <input 
                required value={form.address} placeholder="Địa chỉ giao hàng"
                className="w-full p-5 bg-gray-50 rounded-3xl border-none focus:ring-2 focus:ring-black outline-none"
                onChange={e => setForm({...form, address: e.target.value})}
              />
              <input 
                required value={form.soDienThoai} placeholder="Số điện thoại"
                className="w-full p-5 bg-gray-50 rounded-3xl border-none focus:ring-2 focus:ring-black outline-none"
                onChange={e => setForm({...form, soDienThoai: e.target.value})}
              />
              <select 
                value={form.payment}
                className="w-full p-5 bg-black text-[#D4AF37] rounded-3xl font-black uppercase text-xs tracking-[0.2em] outline-none"
                onChange={e => setForm({...form, payment: e.target.value})}
              >
                <option value="BANK_TRANSFER">Chuyển khoản Ngân hàng</option>
                <option value="COD">Thanh toán khi nhận hàng (COD)</option>
              </select>
            </div>
          </div>

          <div className="p-10 md:p-20 bg-[#fafafa] flex flex-col justify-center items-center">
            <div className="w-full mb-12 p-12 bg-white rounded-[50px] shadow-sm border border-gray-100 text-center">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Thành tiền</span>
              <h3 className="text-5xl font-black italic mt-4 text-black">
                {totalPrice.toLocaleString()}đ
              </h3>
            </div>

            <button 
              type="button"
              onClick={handleConfirmOrder}
              disabled={loading}
              className="w-full bg-black text-[#D4AF37] p-8 rounded-[35px] font-black uppercase tracking-[0.4em] shadow-2xl hover:scale-[1.03] active:scale-95 transition-all disabled:bg-gray-400"
            >
              {loading ? "ĐANG XỬ LÝ..." : "XÁC NHẬN SỞ HỮU"}
            </button>
            
            <button onClick={() => router.back()} className="mt-8 text-[10px] font-black uppercase text-gray-400 hover:text-black transition-colors">
              Quay lại giỏ hàng
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}