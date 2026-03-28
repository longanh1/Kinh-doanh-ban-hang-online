import "./globals.css";
import { Inter } from "next/font/google";
import { Providers } from "./components/Providers"; 
import { CartProvider } from "@/context/CartContext";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Thời trang hiện đại | Shop phụ kiện thời trang",
  description: "Hệ thống bán hàng chuyên nghiệp của Nguyễn Đăng Khoa",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      {/* 1. Để trống className ở body. 
          2. CSS trong globals.css với !important sẽ lo phần nền đen và nháy Gold. 
      */}
      <body>
        {/* THANH CHỮ CHẠY TRÊN CÙNG */}
        <div className="top-bar">
          <div className="animate-marquee">
            💎 MIỄN PHÍ VẬN CHUYỂN ĐƠN HÀNG TRÊN 2.000.000đ • BST KIM CƯƠNG 2026 • GIẢM 10% CHO THÀNH VIÊN MỚI 💎 
            💎 MIỄN PHÍ VẬN CHUYỂN ĐƠN HÀNG TRÊN 2.000.000đ • BST KIM CƯƠNG 2026 • GIẢM 10% CHO THÀNH VIÊN MỚI 💎
          </div>
        </div>

        <Providers>
          <CartProvider>
            <Navbar />
            {/* QUAN TRỌNG: Không đặt bất kỳ class bg-white hay bg-gray nào ở thẻ main.
                Để nó trong suốt thì nền Luxury mới hiện lên được.
            */}
            <main>
              {children}
            </main>
            <Footer />
            <Chatbot />
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}