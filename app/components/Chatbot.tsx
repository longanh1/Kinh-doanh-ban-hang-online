"use client";
import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: "Xin chào! Victus Assistant có thể giúp gì cho bạn ạ? 💎" }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // ✅ Đổi role thành "user" cho chuẩn logic AI và dễ quản lý
    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentInput }),
      });

      const data = await res.json();

      const botMsg = { 
        role: "bot", 
        text: data.reply || "Cảm ơn Khoa! Nhân viên Victus đã nhận được tin và sẽ phản hồi sớm nhất. ✨" 
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Lỗi kết nối Chatbot:", error);
      setMessages((prev) => [...prev, { role: "bot", text: "Xin lỗi Khoa, hệ thống đang bận xíu!" }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:bg-black transition-all"
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-[30px] shadow-2xl border border-gray-100 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-5">
          <div className="bg-blue-700 p-5 text-white text-center font-black italic tracking-widest uppercase">
            VICTUS ASSISTANT
          </div>
          
          <div ref={scrollRef} className="h-80 p-4 bg-gray-50 overflow-y-auto flex flex-col gap-3">
            {messages.map((msg, index) => (
              // ✅ FIX: Kiểm tra đúng role === "user" để căn lề phải
              <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium ${
                  msg.role === "user" 
                  ? "bg-blue-600 text-white rounded-br-none" 
                  : "bg-white text-black shadow-sm rounded-bl-none border border-gray-100"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white border-t flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Hỏi về nhẫn, đồng hồ..." 
              className="flex-1 p-2 bg-gray-100 rounded-xl outline-none text-black text-sm focus:ring-1 focus:ring-blue-500"
            />
            <button 
              onClick={handleSend}
              className="bg-blue-700 text-white px-4 py-2 rounded-xl font-bold hover:bg-black transition active:scale-95"
            >
              Gửi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}