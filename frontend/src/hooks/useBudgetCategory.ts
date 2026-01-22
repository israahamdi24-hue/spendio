import { useEffect, useState, useCallback } from "react";
import { Alert } from "react-native";
import { api } from "../services/api";
import { Budget, Category, CategoryPayload, BudgetPayload, ApiError } from "../types/api";

/**
 * Hook personnalisé pour gérer les budgets et catégories
 * Endpoints:
 * GET  /api/budgets         -> list budgets for user
 * POST /api/budgets         -> create/update budget
 * GET  /api/categories      -> list categories
 * POST /api/categories      -> create category
 * DELETE /api/categories/:id -> delete category
 */

export const useBudgetCategory = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = (error: ApiError | any, action: string) => {
    const message = error?.response?.data?.message || error.message || "Erreur inconnue";
    console.error(`${action} error:`, message);
    setError(message);
    Alert.alert("Erreur", message);
  };

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [bRes, cRes] = await Promise.all([
        api.get<Budget[]>("/budgets"),
        api.get<Category[]>("/categories"),
      ]);
      
      setBudgets(Array.isArray(bRes.data) ? bRes.data : []);
      setCategories(Array.isArray(cRes.data) ? cRes.data : []);
    } catch (error: any) {
      handleError(error, "useBudgetCategory.fetchAll");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const refresh = async () => {
    try {
      setRefreshing(true);
      setError(null);
      await fetchAll();
    } finally {
      setRefreshing(false);
    }
  };

  const addCategory = async (payload: CategoryPayload) => {
    try {
      setError(null);
      await api.post<Category>("/categories", payload);
      await fetchAll();
    } catch (error: any) {
      handleError(error, "addCategory");
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      setError(null);
      await api.delete(`/categories/${id}`);
      await fetchAll();
    } catch (error: any) {
      handleError(error, "deleteCategory");
    }
  };

  const saveBudget = async (payload: BudgetPayload) => {
    try {
      setError(null);
      await api.post<Budget>("/budgets", payload);
      await fetchAll();
    } catch (error: any) {
      handleError(error, "saveBudget");
    }
  };

  return {
    budgets,
    categories,
    loading,
    refreshing,
    error,
    fetchAll,
    refresh,
    addCategory,
    deleteCategory,
    saveBudget,
  };
};
