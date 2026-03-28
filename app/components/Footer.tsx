"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-20 text-black">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Cột 1: Thương hiệu */}
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-black italic text-blue-800 tracking-tighter mb-4">
            Thời trang hiện đại
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed italic">
            Nâng tầm phong cách cá nhân với những món trang sức chế tác thủ công tinh xảo nhất từ Victus Studio.
          </p>
        </div>

        {/* Cột 2: Danh mục */}
        <div>
          <h4 className="font-bold mb-6 text-gray-900 uppercase tracking-widest text-xs">Cửa hàng</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-blue-600 cursor-pointer transition">Nhẫn Kim Cương</li>
            <li className="hover:text-blue-600 cursor-pointer transition">Dây Chuyền Vàng</li>
            <li className="hover:text-blue-600 cursor-pointer transition">Vòng Tay Ngọc Trai</li>
          </ul>
        </div>

        {/* Cột 3: Hỗ trợ */}
        <div>
          <h4 className="font-bold mb-6 text-gray-900 uppercase tracking-widest text-xs">Hỗ trợ khách hàng</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-blue-600 cursor-pointer transition">Chính sách bảo hành</li>
            <li className="hover:text-blue-600 cursor-pointer transition">Hướng dẫn chọn size</li>
            <li className="hover:text-blue-600 cursor-pointer transition">Liên hệ: 090x xxx xxx</li>
          </ul>
        </div>

        {/* Cột 4: Đăng ký nhận tin */}
        <div>
          <h4 className="font-bold mb-6 text-gray-900 uppercase tracking-widest text-xs">Bản tin Victus</h4>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email của bạn..." 
              className="bg-gray-100 border-none rounded-xl p-3 text-sm flex-1 outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button className="bg-black text-white px-4 py-2 rounded-xl font-bold text-xs hover:bg-blue-800 transition">GỬI</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-50 text-center">
        <p className="text-gray-300 text-[10px] font-bold tracking-[0.2em]">
          © 2026 Thời trang hiện đại - ĐỒ ÁN CƠ SỞ IT
        </p>
      </div>
    </footer>
  );
}