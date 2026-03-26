"use client";
import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: "Xin chào! Victus Jewelry có thể giúp gì cho bạn ạ? 💎" }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Tự động cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    // 1. Thêm tin nhắn của người dùng vào danh sách
    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // 2. Tạo phản hồi giả lập sau 1 giây
    setTimeout(() => {
      const botMsg = { 
        role: "bot", 
        text: "Cảm ơn bạn! Nhân viên Victus đã nhận được tin nhắn và sẽ phản hồi bạn trong giây lát. ✨" 
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Nút bấm */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:bg-black transition-all"
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {/* Cửa sổ Chat */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-[30px] shadow-2xl border border-gray-100 overflow-hidden flex flex-col">
          <div className="bg-blue-700 p-5 text-white text-center font-black italic">
            VICTUS ASSISTANT
          </div>
          
          {/* Khu vực hiển thị tin nhắn */}
          <div ref={scrollRef} className="h-80 p-4 bg-gray-50 overflow-y-auto flex flex-col gap-3">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === "user" 
                  ? "bg-blue-600 text-white rounded-br-none" 
                  : "bg-white text-black shadow-sm rounded-bl-none border border-gray-100"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Ô nhập tin nhắn */}
          <div className="p-4 bg-white border-t flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Nhập tin nhắn..." 
              className="flex-1 p-2 bg-gray-100 rounded-xl outline-none text-black text-sm focus:ring-1 focus:ring-blue-500"
            />
            <button 
              onClick={handleSend}
              className="bg-blue-700 text-white px-4 py-2 rounded-xl font-bold hover:bg-black transition"
            >
              Gửi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}