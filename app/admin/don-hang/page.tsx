"use client";
import { useEffect, useState } from "react";

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/orders").then(res => res.json()).then(setOrders);
  }, []);

  return (
    <div className="p-10 bg-white min-h-screen text-black font-sans">
      <h1 className="text-4xl font-black uppercase italic mb-10 border-b-4 border-black pb-4">
        📦 Quản lý vận hành đơn hàng
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black text-[#D4AF37] uppercase text-[10px] tracking-widest">
              <th className="p-4">Mã đơn</th>
              <th className="p-4">Khách hàng</th>
              <th className="p-4">Tổng tiền</th>
              <th className="p-4">Trạng thái</th>
              <th className="p-4">Ngày đặt</th>
              <th className="p-4">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-gray-100 hover:bg-gray-50 transition-all font-bold">
                <td className="p-4">#{o.id}</td>
                <td className="p-4 text-xs">{o.nguoiDung?.hoTen}</td>
                <td className="p-4 text-red-600">{o.tongTien.toLocaleString()}đ</td>
                <td className="p-4">
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-[9px] uppercase">
                    {o.trangThai}
                  </span>
                </td>
                <td className="p-4 text-[10px] text-gray-400">
                  {new Date(o.ngayDat).toLocaleString('vi-VN')}
                </td>
                <td className="p-4">
                  <button className="bg-black text-white px-4 py-2 rounded-lg text-[9px] uppercase hover:bg-gold hover:text-black transition-all">
                    Chi tiết đơn
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}