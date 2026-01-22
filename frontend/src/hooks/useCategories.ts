import { useEffect, useState } from "react";
import { api } from "../services/api";

export const useCategories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Erreur fetch categories:", err);
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async (cat: any) => {
    await api.post("/categories", cat);
    fetchCategories();
  };

  const deleteCategory = async (id: number) => {
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return { categories, addCategory, deleteCategory, loading };
};
