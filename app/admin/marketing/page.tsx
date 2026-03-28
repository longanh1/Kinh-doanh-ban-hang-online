"use client";
import { useEffect, useState } from "react";

export default function MarketingManager() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);

  useEffect(() => {
    // Gọi API lấy mã giảm giá và danh sách nhận tin
    Promise.all([
      fetch("/api/admin/ma-giam-gia").then(res => res.json()),
      fetch("/api/admin/subscribers").then(res => res.json())
    ]).then(([cp, sub]) => {
      setCoupons(cp);
      setSubscribers(sub);
    });
  }, []);

  return (
    <div className="p-10 bg-black text-white min-h-screen">
      <h1 className="text-3xl font-black italic uppercase border-l-4 border-[var(--accent)] pl-4 mb-10">
        Marketing Center 2026 🚀
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* QUẢN LÝ COUPON */}
        <div className="bg-white/5 p-8 rounded-[30px] border border-white/10">
          <h2 className="text-[var(--accent)] font-bold mb-6 uppercase tracking-widest text-xs">Mã Giảm Giá (Coupon)</h2>
          <div className="space-y-4">
            {coupons.map(c => (
              <div key={c.id} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-dashed border-white/20">
                <span className="font-mono font-black text-xl">{c.maCode}</span>
                <span className="text-red-500 font-bold">-{c.phanTramGiam * 100}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* QUẢN LÝ EMAIL NHẬN TIN */}
        <div className="bg-white/5 p-8 rounded-[30px] border border-white/10">
          <h2 className="text-[var(--accent)] font-bold mb-6 uppercase tracking-widest text-xs">Khách Đăng Ký Nhận Tin</h2>
          <div className="space-y-2">
            {subscribers.map(s => (
              <div key={s.id} className="text-sm font-medium py-2 border-b border-white/10 opacity-70">
                📧 {s.emailDangKy}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}