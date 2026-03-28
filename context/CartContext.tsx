"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Định nghĩa kiểu dữ liệu chuẩn khớp với Database 20 bảng
export interface CartItem {
  id: number;
  tenSanPham: string; 
  giaBan: number;     
  hinhAnh?: string;   
  quantity: number;   
  soLuongTon: number; 
}

// 2. Định nghĩa kiểu dữ liệu cho Context (Cái này lúc nãy bạn thiếu nè)
interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("victus_cart");
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (e) {
        console.error("Lỗi đọc giỏ hàng");
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("victus_cart", JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  // THÊM VÀO GIỎ
  const addToCart = (product: any) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        // Kiểm tra soLuongTon (Thay cho stock)
        if (exist.quantity >= product.soLuongTon) {
          alert("⚡ Sản Phẩm này đã đạt giới hạn tồn kho!");
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      
      // Chuyển đổi dữ liệu từ API sang kiểu CartItem của giỏ hàng
      const newItem: CartItem = {
        id: product.id,
        tenSanPham: product.tenSanPham,
        giaBan: product.giaBan,
        soLuongTon: product.soLuongTon,
        quantity: 1,
        hinhAnh: product.albumAnh?.[0]?.duongDanAnh || product.image || ""
      };
      
      return [...prev, newItem];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          // Kiểm tra soLuongTon (Thay cho stock)
          if (newQty > item.soLuongTon) {
            alert("⚠️ Đã đạt số lượng tối đa trong kho!");
            return item;
          }
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("victus_cart");
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  // Tính tiền bằng giaBan (Thay cho price)
  const totalPrice = cart.reduce((sum, item) => sum + item.giaBan * item.quantity, 0);

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        totalItems, 
        totalPrice 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};