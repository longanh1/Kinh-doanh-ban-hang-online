"use client";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  // ✅ NextAuth dùng 'user', không dùng 'hoTen' ở đây
  const { data: session } = useSession();
  const { totalItems } = useCart();

  // ✅ Lấy Role và Tên từ session.user (Đã ép kiểu để hiện chữ ADMIN)
  const userRole = (session?.user as any)?.role; 
  const userName = session?.user?.name || "Khách hàng";

  const navBtnClass = "px-6 py-2 rounded-full border border-[var(--accent)] text-[var(--accent)] font-bold uppercase tracking-widest hover:bg-[var(--accent)] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-95 flex items-center justify-center min-w-[120px]";

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center px-10 py-8 bg-transparent sticky top-0 z-40 border-b border-white/10 backdrop-blur-md gap-6">
      
      {/* LOGO */}
      <div className="flex-1 flex justify-center md:justify-start">
        <Link href="/" className="logo-text text-2xl font-black uppercase italic tracking-tighter text-white">
          Hoàng Kim Các
        </Link>
      </div>

      <div className="flex items-center gap-6">
        {/* ICON GIỎ HÀNG */}
        <Link href="/cart" className="relative group p-2 flex items-center justify-center">
          <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🛒</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce border-2 border-black">
              {totalItems}
            </span>
          )}
        </Link>

        {/* CỤM ĐIỀU HƯỚNG ADMIN - TỰ ĐỘNG HIỆN KHI LÀ ADMIN */}
        {userRole === "ADMIN" && (
          <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 shadow-inner">
            <Link href="/admin/dashboard" className="bg-blue-600 text-white px-3 py-2 rounded-xl font-black uppercase text-[9px] tracking-tighter hover:bg-white hover:text-blue-600 transition-all">
              📊 Thống kê
            </Link>
            <Link href="/admin/products" className="bg-gray-800 text-white px-3 py-2 rounded-xl font-black uppercase text-[9px] tracking-tighter hover:bg-[var(--accent)] hover:text-black transition-all">
              📦 Sản phẩm
            </Link>
            <Link href="/admin/orders" className="bg-red-600 text-white px-3 py-2 rounded-xl font-black animate-pulse uppercase text-[9px] tracking-tighter hover:bg-white hover:text-red-600 transition-all">
              ⚙️ Đơn hàng
            </Link>
          </div>
        )}

        <Link href="/" className={navBtnClass}>Trang chủ</Link>
        
        {!session && (
          <Link href="/register" className={navBtnClass}>Đăng ký</Link>
        )}

        {/* Cụm THÔNG TIN TÀI KHOẢN */}
        {session ? (
          <div className="flex items-center gap-4 border-l border-white/20 pl-6">
            <div className="flex flex-col items-end">
                {/* HIỂN THỊ CHỮ ADMIN/USER RỰC RỠ */}
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${userRole === 'ADMIN' ? 'bg-red-600 text-white' : 'bg-[var(--accent)] text-black'}`}>
                  {userRole || "USER"}
                </span>
                <span className="text-xs font-black text-white">{userName}</span>
            </div>
            
            <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-black flex items-center justify-center font-black border border-white/20 shadow-lg">
              {userName.charAt(0)}
            </div>

            <button onClick={() => signOut()} className={`${navBtnClass} !border-red-500 !text-red-500 hover:!bg-red-500 hover:!text-white`}>
              Thoát
            </button>
          </div>
        ) : (
          <button onClick={() => signIn()} className={navBtnClass}>Đăng nhập</button>
        )}
      </div>
    </nav>
  );
}