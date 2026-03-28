"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"; // ✅ FIX 1: Dùng useRouter chuẩn

export default function AdminOrders() {
  const { data: session, status } = useSession();
  const router = useRouter();// ✅ FIX 2: Khởi tạo useRouter()
  const [orders, setOrders] = useState([]);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  // 1. KIỂM TRA QUYỀN TRUY CẬP (Sửa lại logic lấy Role)
  useEffect(() => {
    if (status === "loading") return;
    const userRole = (session?.user as any)?.role;
    if (status === "unauthenticated" || userRole !== "ADMIN") {
      alert("⚠️ Khu vực cấm! Chỉ Admin Khoa mới có quyền truy cập.");
      router.push("/");
    }
  }, [session, status, router]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error("Không lấy được đơn hàng:", error);
    }
  };

  useEffect(() => {
    if ((session?.user as any)?.role === "ADMIN") {
      fetchOrders();
    }
  }, [session]);

  const updateStatus = async (id: number, nextStatus: string) => {
    setLoadingId(id);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, trangThai: nextStatus }), // Gửi trangThai về API
      });

      if (res.ok) {
        await fetchOrders();
      } else {
        const err = await res.json();
        alert("Lỗi: " + err.error);
      }
    } catch (error) {
      alert("Lỗi kết nối Server!");
    } finally {
      setLoadingId(null);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-[#D4AF37]">
        <h2 className="text-xl font-black animate-pulse tracking-widest uppercase italic">
          Đang xác minh quyền quản trị...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10 border-b-4 border-black pb-4">
          <h1 className="text-4xl font-black italic uppercase">VẬN HÀNH ĐƠN HÀNG</h1>
          <span className="bg-black text-[#D4AF37] px-4 py-2 rounded-full text-xs font-bold uppercase">
            SẾP KHOA: {session?.user?.name}
          </span>
        </div>
        
        <div className="grid gap-8">
          {orders.length === 0 && (
            <div className="text-center p-20 border-2 border-dashed border-gray-300 rounded-[40px]">
                <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Chưa có đơn hàng nào thực tế trong MySQL</p>
            </div>
          )}
          
          {orders.map((order: any) => (
            <div key={order.id} className="border-4 border-black p-8 rounded-[40px] flex flex-col md:flex-row justify-between items-start md:items-center shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] bg-white">
              <div className="space-y-2">
                <p className="font-mono text-[10px] text-gray-400 uppercase tracking-tighter">Mã: #VICTUS_{order.id}</p>
                {/* Lấy hoTen từ bảng nguoiDung liên kết */}
                <h3 className="text-2xl font-black uppercase italic">{order.nguoiDung?.hoTen || "Khách ẩn danh"}</h3>
                <p className="font-bold text-blue-700 text-xl">{(order.tongTien || 0).toLocaleString()}đ</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase">📍 {order.ghiChu}</p>
                
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[10px] font-black text-gray-400 uppercase italic">Trạng thái:</span>
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    order.trangThai === "CHO_DUYET" ? "bg-gray-100 text-gray-500 border border-gray-300" :
                    order.trangThai === "DA_XAC_NHAN" ? "bg-blue-100 text-blue-600 border border-blue-200" :
                    order.trangThai === "DANG_GIAO" ? "bg-orange-100 text-orange-600 border border-orange-200 animate-pulse" :
                    order.trangThai === "THANH_CONG" ? "bg-green-100 text-green-700 border border-green-200" :
                    "bg-red-100 text-red-600 border border-red-200"
                  }`}>
                    {order.trangThai === "CHO_DUYET" && "⌛ Chờ xác nhận"}
                    {order.trangThai === "DA_XAC_NHAN" && "✅ Đã xác nhận"}
                    {order.trangThai === "DANG_GIAO" && "🚚 Đang giao hàng"}
                    {order.trangThai === "THANH_CONG" && "💎 Đã hoàn thành"}
                    {order.trangThai === "DA_HUY" && "❌ Đã hủy đơn"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
                {order.trangThai === "CHO_DUYET" && (
                  <button onClick={() => updateStatus(order.id, "DA_XAC_NHAN")} className="bg-black text-[#D4AF37] px-6 py-3 rounded-2xl font-black text-[10px] uppercase hover:bg-blue-600 hover:text-white transition-all">
                    Xác nhận đơn
                  </button>
                )}

                {order.trangThai === "DA_XAC_NHAN" && (
                  <button onClick={() => updateStatus(order.id, "DANG_GIAO")} className="bg-black text-[#D4AF37] px-6 py-3 rounded-2xl font-black text-[10px] uppercase hover:bg-orange-500 hover:text-white transition-all">
                    Giao hàng ngay 🚚
                  </button>
                )}

                {order.trangThai === "DANG_GIAO" && (
                  <button onClick={() => updateStatus(order.id, "THANH_CONG")} className="bg-green-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase hover:bg-black transition-all">
                    Hoàn tất đơn
                  </button>
                )}

                {["CHO_DUYET", "DA_XAC_NHAN"].includes(order.trangThai) && (
                  <button onClick={() => updateStatus(order.id, "DA_HUY")} className="border-2 border-red-500 text-red-500 px-6 py-3 rounded-2xl font-black text-[10px] uppercase hover:bg-red-500 hover:text-white transition-all">
                    Hủy đơn
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}