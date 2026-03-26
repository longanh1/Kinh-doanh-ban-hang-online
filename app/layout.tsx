import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer"; // Thêm dòng này

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="antialiased">
        <CartProvider>
          {children}
          <Footer /> {/* Footer nằm ở đây */}
          <Chatbot />
        </CartProvider>
      </body>
    </html>
  );
}