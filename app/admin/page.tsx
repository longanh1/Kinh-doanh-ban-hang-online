"use client";
import { useState } from "react";
import Link from "next/link";

export default function AdminPage() {
  const [form, setForm] = useState({ title: "", price: "", image: "", description: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("✅ Đã thêm sản phẩm vào MySQL thành công!");
        setForm({ title: "", price: "", image: "", description: "" });
      }
    } catch (error) {
      alert("❌ Lỗi khi thêm sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-12 text-black">
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-[40px] shadow-2xl">
        <Link href="/" className="text-blue-600 font-bold mb-6 inline-block">← Quay lại Shop</Link>
        <h1 className="text-3xl font-black mb-8 italic">QUẢN TRỊ VIÊN VICTUS</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-bold mb-2">Tên sản phẩm:</label>
            <input 
              type="text" required
              value={form.title}
              onChange={(e) => setForm({...form, title: e.target.value})}
              className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ví dụ: Nhẫn Kim Cương Victus"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold mb-2">Giá bán (VNĐ):</label>
              <input 
                type="number" required
                value={form.price}
                onChange={(e) => setForm({...form, price: e.target.value})}
                className="w-full p-4 bg-gray-50 rounded-2xl border-none"
              />
            </div>
            <div>
              <label className="block font-bold mb-2">Hình ảnh (URL):</label>
              <input 
                type="text" required
                value={form.image}
                onChange={(e) => setForm({...form, image: e.target.value})}
                className="w-full p-4 bg-gray-50 rounded-2xl border-none"
                placeholder="https://..."
              />
            </div>
          </div>

          <div>
            <label className="block font-bold mb-2">Mô tả sản phẩm:</label>
            <textarea 
              rows={4}
              value={form.description}
              onChange={(e) => setForm({...form, description: e.target.value})}
              className="w-full p-4 bg-gray-50 rounded-2xl border-none"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-700 text-white py-5 rounded-3xl font-black text-xl hover:bg-black transition-all shadow-xl disabled:bg-gray-400"
          >
            {loading ? "ĐANG LƯU..." : "THÊM VÀO DATABASE"}
          </button>
        </form>
      </div>
    </main>
  );
}