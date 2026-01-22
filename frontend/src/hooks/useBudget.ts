import { useState, useEffect } from "react";
import { api } from "../services/api";

export const useBudget = (userId: number, month: string) => {
  const [data, setData] = useState({
    budget: 0,
    expenses: 0,
    remaining: 0,
    percentage: 0,
    categories: [] as { category: string; total: number }[],
  });
  const [loading, setLoading] = useState(false);

  const fetchBudget = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/budgets/${userId}/${month}`);
      setData(res.data);
    } catch (err) {
      console.log("Erreur budget :", err);
    } finally {
      setLoading(false);
    }
  };

  const saveBudget = async (amount: number) => {
    try {
      await api.post("/budgets", { user_id: userId, month, amount });
      await fetchBudget();
    } catch (err) {
      console.log("Erreur saveBudget :", err);
    }
  };

  useEffect(() => {
    fetchBudget();
  }, [month]);

  return { data, fetchBudget, saveBudget, loading };
};
