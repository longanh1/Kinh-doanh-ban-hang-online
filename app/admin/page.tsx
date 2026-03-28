"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"; // ✅ Dùng useRouter thay vì redirect trực tiếp ở ngoài

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  // ✅ Khởi tạo state khớp với Schema 20 bảng (tenSanPham, giaBan, hinhAnh, soLuongTon)
  const [newProduct, setNewProduct] = useState({ 
    tenSanPham: "", 
    giaBan: "", 
    hinhAnh: "", 
    danhMucId: "1", 
    soLuongTon: 10 
  });

  // 1. Bảo vệ trang Admin Client Side
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/api/auth/signin");
    } else if (session && (session.user as any)?.role !== "ADMIN") {
      router.push("/"); // Không phải Admin thì về trang chủ
    }
  }, [status, session, router]);

  // 2. Lấy danh sách sản phẩm (Dùng Schema tiếng Việt)
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Lỗi lấy sản phẩm:", error);
    }
  };

  useEffect(() => { 
    if (status === "authenticated") fetchProducts(); 
  }, [status]);

  // 3. Hàm thêm sản phẩm
  const handleAddProduct = async () => {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
    if (res.ok) {
      alert("✅ Đã thêm tuyệt phẩm mới vào kho!");
      setShowModal(false);
      fetchProducts();
    } else {
      alert("❌ Lỗi thêm sản phẩm rồi Khoa ơi!");
    }
  };

  if (status === "loading") return <div className="p-10 text-white bg-black min-h-screen">Đang kiểm tra quyền hạn Admin...</div>;

  return (
    <div className="p-10 max-w-7xl mx-auto text-black min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-black uppercase italic tracking-tighter">Quản trị cửa hàng</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-700 text-white px-8 py-3 rounded-full font-bold hover:bg-black transition-all shadow-lg"
        >
          + THÊM SẢN PHẨM
        </button>
      </div>

      {/* BẢNG DANH SÁCH SẢN PHẨM */}
      <div className="bg-white rounded-[30px] shadow-2xl overflow-hidden border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
            <tr>
              <th className="p-6">Sản phẩm</th>
              <th className="p-6">Giá niêm yết</th>
              <th className="p-6">Tồn kho</th>
              <th className="p-6">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((p: any) => (
              <tr key={p.id} className="hover:bg-gray-50 transition">
                <td className="p-6 flex items-center gap-4">
                  <img src={p.hinhAnh || "/images/placeholder.jpg"} className="w-12 h-12 rounded-lg object-cover border border-gray-100" />
                  <span className="font-bold text-gray-900">{p.tenSanPham}</span>
                </td>
                <td className="p-6 font-bold text-blue-700">{Number(p.giaBan || 0).toLocaleString()}đ</td>
                <td className="p-6 font-medium">
                   <span className={`px-3 py-1 rounded-full text-xs ${p.soLuongTon > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p.soLuongTon > 0 ? `Còn ${p.soLuongTon}` : "Hết hàng"}
                   </span>
                </td>
                <td className="p-6">
                  <button className="text-blue-600 font-bold mr-4 hover:underline">Sửa</button>
                  <button className="text-red-500 font-bold hover:underline">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL THÊM SẢN PHẨM */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white p-10 rounded-[40px] w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-2xl font-black mb-6 uppercase italic tracking-tighter">Thêm Sản Phẩm mới</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Tên trang sức" className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-blue-500" onChange={(e)=>setNewProduct({...newProduct, tenSanPham: e.target.value})} />
              <input type="number" placeholder="Giá tiền (VNĐ)" className="w-full p-4 bg-gray-100 rounded-2xl border-none" onChange={(e)=>setNewProduct({...newProduct, giaBan: e.target.value})} />
              <input type="text" placeholder="Link hình ảnh" className="w-full p-4 bg-gray-100 rounded-2xl border-none" onChange={(e)=>setNewProduct({...newProduct, hinhAnh: e.target.value})} />
            </div>
            
            <div className="flex gap-4 mt-8">
              <button onClick={() => setShowModal(false)} className="flex-1 p-4 font-bold text-gray-400 hover:text-black transition-colors uppercase text-xs">Hủy bỏ</button>
              <button onClick={handleAddProduct} className="flex-1 p-4 font-bold bg-blue-700 text-white rounded-2xl shadow-lg hover:bg-black transition-all">LƯU VÀO KHO</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}