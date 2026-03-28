"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export default function OrderHistory() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        if (res.ok) setOrders(data);
      } catch (err) {
        console.error("Lỗi:", err);
      } finally {
        setLoading(false);
      }
    };
    if (session) fetchOrders();
  }, [session]);

  if (loading) return <div className="p-20 text-center font-black animate-pulse">ĐANG TRÍCH XUẤT LỊCH SỬ...</div>;

  return (
    <div className="min-h-screen bg-white p-10 md:p-20 text-black">
      <h1 className="text-4xl font-black uppercase italic mb-12 border-b-4 border-black inline-block">
        Bộ sưu tập đã sở hữu
      </h1>

      <div className="space-y-10">
        {orders.length > 0 ? (
          orders.map((order: any) => (
            <div key={order.id} className="border border-gray-100 rounded-[40px] p-8 bg-gray-50 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Mã đơn hàng</p>
                  <p className="font-black text-lg">#LUXURY_{order.id}</p>
                </div>
                <div className="text-right">
                  <span className="px-4 py-2 bg-black text-[var(--accent)] text-[10px] font-bold rounded-full uppercase">
                    {order.status === "PENDING" ? "Đang chế tác" : "Đã bàn giao"}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-6 bg-white p-4 rounded-2xl">
                    <img src={item.product.image} className="w-16 h-16 object-contain" />
                    <div className="flex-1">
                      <h4 className="font-bold uppercase text-xs">{item.product.title}</h4>
                      <p className="text-[10px] text-gray-400">Số lượng: {item.quantity}</p>
                    </div>
                    <p className="font-black text-sm">{(item.price * item.quantity).toLocaleString()}đ</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 flex justify-between items-center">
                <p className="text-[10px] text-gray-400 italic">Ngày sở hữu: {new Date(order.createdAt).toLocaleDateString()}</p>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase text-gray-400">Tổng giá trị đơn hàng</p>
                  <p className="text-2xl font-black text-[var(--accent)] drop-shadow-sm">{order.totalAmount.toLocaleString()}đ</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 font-bold uppercase italic">Khoa chưa sở hữu Sản Phẩm nào...</p>
          </div>
        )}
      </div>
    </div>
  );
}