"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function ProductReview({ productId }: { productId: string }) {
  const { data: session } = useSession();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!comment) return alert("Khoa ơi, hãy viết vài lời nhận xét nhé!");
    setLoading(true);
    
    // Giả lập gửi API
    setTimeout(() => {
      alert("Đánh giá của bạn đã được gửi thành công!");
      setComment("");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="mt-20 p-10 bg-gray-50 rounded-[40px] border border-dashed border-gray-200 shadow-sm">
      <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-8 text-black">
        Khách hàng nói gì?
      </h3>

      {session ? (
        <div className="space-y-6">
          {/* Chọn số sao nhấp nháy */}
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className={`text-3xl transition-all ${rating >= star ? "text-yellow-400 animate-blink" : "text-gray-300"}`}
              >
                ★
              </button>
            ))}
            <span className="ml-4 font-bold text-gray-400 uppercase text-[10px] self-center">
              {rating}/5 SAO LUNG LINH
            </span>
          </div>

          <textarea
            placeholder="Viết cảm nhận của Khoa về món trang sức này..."
            className="w-full p-6 bg-white rounded-3xl border-none focus:ring-2 focus:ring-blue-600 outline-none shadow-inner min-h-[120px] text-black"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-blue-700 transition-all active:scale-95 disabled:bg-gray-400 shadow-xl"
          >
            {loading ? "ĐANG GỬI..." : "GỬI ĐÁNH GIÁ"}
          </button>
        </div>
      ) : (
        <p className="text-gray-400 font-bold italic uppercase tracking-widest text-sm py-4">
          — Đăng nhập ngay để trở thành người đầu tiên đánh giá sản phẩm này —
        </p>
      )}

      {/* Hiển thị các đánh giá mẫu */}
      <div className="mt-12 space-y-8 border-t pt-10 border-gray-200">
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-800 shadow-sm animate-pulse">K</div>
          <div>
            <p className="font-black uppercase text-xs tracking-widest mb-1 text-black">Khoa Legends</p>
            <p className="text-sm text-gray-500 italic">"Nhẫn đẹp quá, nhấp nháy trên máy Victus nhìn cực kỳ đẳng cấp!"</p>
            <p className="text-yellow-400 text-xs mt-2">★★★★★</p>
          </div>
        </div>
      </div>
    </div>
  );
}