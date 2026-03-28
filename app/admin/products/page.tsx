"use client";
import { useState, useEffect } from "react";

export default function AdminProducts() {
  const [products, setProducts] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  
  // ✅ FIX 1: Khởi tạo Form khớp với Schema 20 bảng (tenSanPham, giaBan, hinhAnh, soLuongTon)
  const [form, setForm] = useState({ 
    tenSanPham: "", 
    giaBan: "", 
    hinhAnh: "", 
    danhMucId: 1, 
    moTa: "", 
    soLuongTon: 10 
  });

  // 1. LẤY DỮ LIỆU THỰC TẾ
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      // Nếu API trả về mảng thì set, không thì để mảng rỗng để tránh lỗi .map()
      setProducts(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (error) {
      console.error("Lỗi kết nối database:", error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // 2. THÊM SẢN PHẨM (POST)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    
    if (res.ok) {
      alert("💎 Sản Phẩm đã được ghi vào MySQL thành công!");
      setForm({ tenSanPham: "", giaBan: "", hinhAnh: "", danhMucId: 1, moTa: "", soLuongTon: 10 });
      fetchProducts();
    } else {
      alert("Lỗi: Không thể thêm sản phẩm!");
    }
  };

  // 3. XÓA SẢN PHẨM (Sửa ID thành kiểu số chuẩn)
  const deleteProduct = async (id: number) => {
    if (confirm("Xóa món này khỏi hệ thống hả Khoa?")) {
      const res = await fetch(`/api/admin/products?id=${id}`, { 
        method: "DELETE" 
      });

      if (res.ok) {
        alert("🗑️ Đã xóa sạch dữ liệu thực tế!");
        fetchProducts();
      } else {
        alert("Lỗi: Không xóa được!");
      }
    }
  };

  if (loading) return <div className="p-20 text-center font-black animate-pulse text-blue-700">ĐANG TRÍCH XUẤT DỮ LIỆU TỪ MYSQL...</div>;

  return (
    <div className="p-10 bg-white min-h-screen text-black font-sans">
      <h1 className="text-4xl font-black italic uppercase text-blue-700 mb-10 tracking-tighter">
        QUẢN LÝ KHO HÀNG HIỆU
      </h1>

      {/* Form Thêm Sản Phẩm */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20 p-10 border-[3px] border-black rounded-[40px] shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] bg-gray-50">
        <div className="col-span-2 mb-4">
            <h2 className="text-xl font-black uppercase italic">Nhập Sản Phẩm mới</h2>
        </div>
        <input type="text" placeholder="Tên trang sức" className="p-4 border-2 border-black rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" value={form.tenSanPham} onChange={e => setForm({...form, tenSanPham: e.target.value})} required />
        <input type="number" placeholder="Giá tiền (VNĐ)" className="p-4 border-2 border-black rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" value={form.giaBan} onChange={e => setForm({...form, giaBan: e.target.value})} required />
        <input type="text" placeholder="Link ảnh sản phẩm" className="p-4 border-2 border-black rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" value={form.hinhAnh} onChange={e => setForm({...form, hinhAnh: e.target.value})} required />
        <input type="number" placeholder="Số lượng tồn kho" className="p-4 border-2 border-black rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" value={form.soLuongTon} onChange={e => setForm({...form, soLuongTon: Number(e.target.value)})} required />
        
        <textarea placeholder="Mô tả chi tiết sản phẩm..." className="col-span-2 p-4 border-2 border-black rounded-2xl outline-none h-32 focus:ring-2 focus:ring-blue-500" value={form.moTa} onChange={e => setForm({...form, moTa: e.target.value})} />
        
        <button type="submit" className="col-span-2 bg-black text-[#D4AF37] p-5 rounded-2xl font-black uppercase tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-lg border-none cursor-pointer">
          THÊM VÀO CỬA HÀNG 🚀
        </button>
      </form>

      {/* Danh sách sản phẩm */}
      <div className="grid grid-cols-1 gap-6">
        <h2 className="text-2xl font-black uppercase italic mb-4">Sản phẩm đang bán ({products.length})</h2>
        {products.length === 0 ? (
          <p className="text-gray-400 italic">Kho hàng đang trống, hãy thêm sản phẩm đầu tiên nhé!</p>
        ) : (
          products.map((p: any) => (
            <div key={p.id} className="flex items-center justify-between p-6 border-4 border-black rounded-[30px] hover:shadow-xl transition-all bg-white group">
              <div className="flex items-center gap-8">
                {/* ✅ Sửa p.image thành p.hinhAnh */}
                <img src={p.hinhAnh || "/images/placeholder.jpg"} className="w-24 h-24 object-cover rounded-2xl border-2 border-gray-100 group-hover:scale-110 transition-transform" />
                <div>
                  {/* ✅ Sửa p.title thành p.tenSanPham */}
                  <p className="font-black uppercase text-xl italic">{p.tenSanPham}</p>
                  {/* ✅ Sửa p.price thành p.giaBan */}
                  <p className="text-blue-700 font-black text-lg">{(Number(p.giaBan) || 0).toLocaleString()}đ</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Tồn kho: {p.soLuongTon} món</p>
                </div>
              </div>
              <button onClick={() => deleteProduct(p.id)} className="bg-red-500 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs hover:bg-black transition-all shadow-md active:scale-95 border-none cursor-pointer">
                XÓA VĨNH VIỄN
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}