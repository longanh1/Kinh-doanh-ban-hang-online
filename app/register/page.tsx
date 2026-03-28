"use client";
import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ Đã sửa thành useRouter
import Link from "next/link";

export default function RegisterPage() {
  // ✅ Thêm email vào state để khớp Schema 20 bảng
  const [form, setForm] = useState({ soDienThoai: "", matKhau: "", hoTen: "", email: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // ✅ Đã sửa thành useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        alert("💎 Tuyệt phẩm! Đăng ký thành công.");
        router.push("/api/auth/signin");
      } else {
        alert(data.error || "Lỗi đăng ký rồi Khoa ơi!");
      }
    } catch (error) {
      alert("Lỗi kết nối server!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 bg-black text-white">
      <div className="max-w-xl w-full p-12 md:p-16 border border-white/10 shadow-2xl bg-[#0a0a0a] rounded-[40px]">
        
        <div className="text-center mb-10">
          <p className="text-[10px] font-black tracking-[0.5em] uppercase text-gray-500 mb-2">Gia nhập</p>
          <h1 className="text-4xl italic tracking-tighter uppercase text-[var(--accent)]">Hoàng Kim Các</h1>
        </div>
        
        <form onSubmit={handleRegister} className="flex flex-col gap-6">
          {/* Họ và tên */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-4 text-gray-400">Họ và tên</label>
            <input
              type="text"
              placeholder="Nguyễn Đăng Khoa..."
              className="w-full p-5 bg-white/5 border border-white/10 rounded-[20px] outline-none text-white focus:border-[var(--accent)]"
              onChange={(e) => setForm({ ...form, hoTen: e.target.value })}
              required
            />
          </div>

          {/* Email (Bắt buộc cho 20 bảng) */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-4 text-gray-400">Email</label>
            <input
              type="email"
              placeholder="khoa@example.com"
              className="w-full p-5 bg-white/5 border border-white/10 rounded-[20px] outline-none text-white focus:border-[var(--accent)]"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* Số điện thoại */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-4 text-gray-400">Số điện thoại</label>
            <input
              type="text"
              placeholder="09xx xxx xxx"
              className="w-full p-5 bg-white/5 border border-white/10 rounded-[20px] outline-none text-white focus:border-[var(--accent)]"
              onChange={(e) => setForm({ ...form, soDienThoai: e.target.value })}
              required
            />
          </div>

          {/* Mật khẩu */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest ml-4 text-gray-400">Mật khẩu</label>
            <input
              type="password" // ✅ Đã sửa từ matKhau thành password
              placeholder="••••••••"
              className="w-full p-5 bg-white/5 border border-white/10 rounded-[20px] outline-none text-white focus:border-[var(--accent)]"
              onChange={(e) => setForm({ ...form, matKhau: e.target.value })}
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full p-6 bg-[var(--accent)] text-black font-black uppercase tracking-[0.3em] rounded-[20px] hover:scale-[1.02] active:scale-95 transition-all mt-4 disabled:opacity-50"
          >
            {loading ? "ĐANG XỬ LÝ..." : "TẠO TÀI KHOẢN NGAY"}
          </button>
        </form>
        
        <div className="mt-10 text-center border-t pt-8 border-white/10">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
            Đã là thành viên? <Link href="/api/auth/signin" className="text-[var(--accent)] ml-2 underline">Đăng nhập</Link>
          </p>
        </div>
      </div>
    </div>
  );
}