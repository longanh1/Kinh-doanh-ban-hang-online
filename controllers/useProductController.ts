import { useState, useEffect } from "react";
import { Product } from "../models/Product";
import { ApiService } from "../services/ApiService";

export const useProductController = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ApiService.getAllProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  return { products, loading };
};