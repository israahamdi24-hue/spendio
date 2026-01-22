import { Request, Response } from "express";
import db from "../config/database";
import { RowDataPacket } from "mysql2";

export const getMonthlyBudget = async (req: Request, res: Response) => {
  const { userId, month } = req.params;

  try {
    // Récupérer le budget du mois
    const [budgetRows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM budgets WHERE user_id = ? AND month = ?",
      [userId, month]
    );

    const budget = budgetRows.length > 0 ? budgetRows[0].amount : 0;

    //  Récupérer les dépenses du mois
    const [expenseRows] = await db.query<RowDataPacket[]>(
      "SELECT SUM(amount) AS total FROM transactions WHERE user_id = ? AND type = 'expense' AND DATE_FORMAT(date, '%Y-%m') = ?",
      [userId, month]
    );

    const totalExpenses = expenseRows[0].total || 0;
    const remaining = budget - totalExpenses;
    const percentage = budget ? (totalExpenses / budget) * 100 : 0;

    // Dépenses par catégorie
    const [categoryRows] = await db.query<RowDataPacket[]>(
      `SELECT c.name AS category, SUM(t.amount) AS total
       FROM transactions t
       JOIN categories c ON c.id = t.category_id
       WHERE t.user_id = ? AND t.type = 'expense' AND DATE_FORMAT(t.date, '%Y-%m') = ?
       GROUP BY c.name`,
      [userId, month]
    );

    res.json({
      budget,
      expenses: totalExpenses,
      remaining,
      percentage,
      categories: categoryRows,
    });
  } catch (error) {
    console.error("Erreur getMonthlyBudget :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

//Ajouter ou mettre à jour un budget
export const saveBudget = async (req: Request, res: Response) => {
  const { user_id, month, amount } = req.body;

  try {
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM budgets WHERE user_id = ? AND month = ?",
      [user_id, month]
    );

    if (rows.length > 0) {
      await db.query("UPDATE budgets SET amount = ? WHERE user_id = ? AND month = ?", [
        amount,
        user_id,
        month,
      ]);
      res.json({ message: "Budget mis à jour" });
    } else {
      await db.query("INSERT INTO budgets (user_id, month, amount) VALUES (?, ?, ?)", [
        user_id,
        month,
        amount,
      ]);
      res.json({ message: "Budget ajouté" });
    }
  } catch (error) {
    console.error("Erreur saveBudget :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Récupérer tous les budgets de l'utilisateur
export const getBudgets = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Non autorisé" });
    }

    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT 
        b.id,
        b.month,
        b.amount AS limit,
        IFNULL(SUM(t.amount), 0) AS spent
       FROM budgets b
       LEFT JOIN transactions t ON t.user_id = b.user_id 
         AND t.type = 'expense' 
         AND DATE_FORMAT(t.date, '%Y-%m') = b.month
       WHERE b.user_id = ?
       GROUP BY b.id, b.month, b.amount
       ORDER BY b.month DESC`,
      [userId]
    );

    res.json(rows);
  } catch (error) {
    console.error("Erreur getBudgets :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Historique des budgets
export const getBudgetHistory = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT month, amount AS budget,
        (SELECT IFNULL(SUM(amount), 0)
         FROM transactions
         WHERE user_id = ? AND type = 'expense' AND DATE_FORMAT(date, '%Y-%m') = budgets.month) AS expenses
       FROM budgets
       WHERE user_id = ?
       ORDER BY month DESC
       LIMIT 6`,
      [userId, userId]
    );

    res.json(rows);
  } catch (error) {
    console.error("Erreur getBudgetHistory :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
