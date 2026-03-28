"use client";
import { SessionProvider } from "next-auth/react";
import { CartProvider } from "@/context/CartContext"; // 1. Thêm dòng import này

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {/* 2. Bọc CartProvider vòng quanh children */}
      <CartProvider>
        {children}
      </CartProvider>
    </SessionProvider>
  );
}