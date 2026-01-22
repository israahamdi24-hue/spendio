import { Request, Response } from "express";
import db from "../config/database";
import { Transaction } from "../models/Transaction";

export const createTransaction = async (req: Request, res: Response) => {
  try {
    const { user_id, category_id, type, amount, date, description } = req.body as Transaction;

    if (!user_id || !category_id || !type || !amount || !date)
      return res.status(400).json({ message: "Champs obligatoires manquants" });

    const query = `
      INSERT INTO transactions (user_id, category_id, type, amount, date, description)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const connection = await db.getConnection();
    await connection.query(query, [user_id, category_id, type, amount, date, description]);
    connection.release();
    res.status(201).json({ message: "Transaction ajoutée" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};


export const getTransactions = async (req: Request, res: Response) => {
  try {
    const { type, startDate, endDate } = req.query;
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Utilisateur non authentifié" });
    }

    let query = `
      SELECT t.*, c.name AS category_name
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = ?
    `;
    const params: any[] = [userId];

    if (type) {
      query += " AND t.type = ?";
      params.push(type);
    }
    if (startDate && endDate) {
      query += " AND t.date BETWEEN ? AND ?";
      params.push(startDate, endDate);
    }

    query += " ORDER BY t.date DESC";

    const connection = await db.getConnection();
    const [results] = await connection.query(query, params);
    connection.release();
    res.json(results);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { category_id, type, amount, date, description } = req.body as Transaction;

    const query = `
      UPDATE transactions 
      SET category_id=?, type=?, amount=?, date=?, description=? 
      WHERE id=?
    `;
    const connection = await db.getConnection();
    await connection.query(query, [category_id, type, amount, date, description, id]);
    connection.release();
    res.json({ message: "Transaction modifiée" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const connection = await db.getConnection();
    await connection.query("DELETE FROM transactions WHERE id = ?", [id]);
    connection.release();
    res.json({ message: "Transaction supprimée" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
