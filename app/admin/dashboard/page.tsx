"use client";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/dashboard");
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Lỗi lấy thống kê:", err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleRestock = async (productId: number, tenSanPham: string) => {
    const input = document.getElementById(`input-${productId}`) as HTMLInputElement;
    const quantity = input.value;

    if (!quantity || Number(quantity) <= 0) {
      alert("Khoa ơi, nhập số lượng hàng thực tế cần nhập nhé!");
      return;
    }

    try {
      // ✅ FIX: PATCH đúng API nhập kho
      const res = await fetch("/api/admin/products/restock", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: productId, quantity: Number(quantity) })
      });

      if (res.ok) {
        alert(`✅ Đã nhập thêm ${quantity} Sản Phẩm "${tenSanPham}" vào kho thành công!`);
        input.value = ""; 
        fetchStats(); // Cập nhật con số thực tế ngay lập tức
      }
    } catch (error) {
      alert("Lỗi kết nối hệ thống nhập hàng!");
    }
  };

  if (!stats) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="p-20 text-center font-black animate-bounce text-black text-xl tracking-[0.3em]">
        ĐANG TỔNG HỢP DỮ LIỆU VẬN HÀNH...
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white p-10 font-sans text-black">
      <h1 className="text-4xl font-black uppercase italic mb-10 border-b-8 border-black pb-4">
        Báo cáo vận hành - Admin Khoa
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Doanh Thu - FIX: Đảm bảo số không bị undefined */}
        <div className="bg-black text-[#D4AF37] p-10 rounded-[40px] shadow-2xl">
          <p className="text-xs font-bold uppercase tracking-widest opacity-70">Doanh thu thực tế (Đã giao)</p>
          <h2 className="text-4xl font-black mt-2">{(stats.totalRevenue || 0).toLocaleString()}đ</h2>
        </div>

        {/* Đơn Hàng */}
        <div className="border-4 border-black p-10 rounded-[40px] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Quy mô đơn hàng</p>
          <h2 className="text-4xl font-black mt-2">{stats.totalOrders || 0} Đơn</h2>
        </div>

        {/* Cảnh Báo Kho - Tự động đổi màu khi có hàng sắp hết */}
        <div className={`${(stats.lowStockProducts?.length > 0) ? "bg-red-600 text-white animate-pulse" : "bg-green-600 text-white"} p-10 rounded-[40px] shadow-2xl`}>
          <p className="text-xs font-bold uppercase tracking-widest opacity-80">Trạng thái tồn kho</p>
          <h2 className="text-4xl font-black mt-2">{stats.lowStockProducts?.length || 0} Mã cần nhập hàng</h2>
        </div>
      </div>

      {/* KHU VỰC ĐIỀU HÀNH NHẬP KHO */}
      <div className="mt-12 p-10 border-4 border-black rounded-[50px] bg-gray-50">
        <h3 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-4">
          <span className="w-4 h-10 bg-red-600 rounded-full"></span>
          Trạm nhập hàng cấp bách
        </h3>

        {stats.lowStockProducts?.length > 0 ? (
          <div className="grid gap-6">
            {stats.lowStockProducts.map((p: any, i: number) => (
              <div key={i} className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100 gap-4">
                <div className="flex-1">
                  {/* ✅ FIX: Dùng tenSanPham thay cho title */}
                  <h4 className="font-black uppercase text-sm">{p.tenSanPham}</h4>
                  {/* ✅ FIX: Dùng soLuongTon thay cho stock */}
                  <p className="text-red-600 font-bold text-xs uppercase italic">Hiện chỉ còn: {p.soLuongTon} sản phẩm</p>
                </div>

                <div className="flex items-center gap-3">
                  <input 
                    type="number" 
                    id={`input-${p.id}`}
                    placeholder="Số lượng"
                    className="w-24 p-3 bg-gray-100 rounded-2xl border-none focus:ring-2 focus:ring-black font-black text-center"
                  />
                  <button 
                    onClick={() => handleRestock(p.id, p.tenSanPham)}
                    className="bg-black text-[#D4AF37] px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg"
                  >
                    NHẬP KHO NGAY
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-green-600 font-black uppercase tracking-widest italic">💎 Toàn bộ kho hàng đang ở trạng thái an toàn!</p>
          </div>
        )}
      </div>
    </div>
  );
}