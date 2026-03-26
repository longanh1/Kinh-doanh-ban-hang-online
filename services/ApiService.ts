import { Product } from "../models/Product";

export const ApiService = {
  async getAllProducts(searchTerm: string = ""): Promise<Product[]> {
    try {
      // Gửi kèm từ khóa search lên API
      const res = await fetch(`/api/products?search=${encodeURIComponent(searchTerm)}`, { cache: 'no-store' });
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      return [];
    }
  },

  
  // Lấy chi tiết 1 sản phẩm theo ID
  async getProductById(id: number): Promise<Product | undefined> {
    try {
      const res = await fetch("/api/products", { cache: 'no-store' });
      const products: Product[] = await res.json();
      return products.find((p: Product) => p.id === id);
    } catch (error) {
      return undefined;
    }
  }
};