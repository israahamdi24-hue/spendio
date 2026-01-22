import { Request, Response } from "express";
import db from "../config/database";
import { RowDataPacket } from "mysql2";

// 🔹 Lister les catégories
export const getCategories = async (_: Request, res: Response) => {
  try {
    const [rows] = await db.query<RowDataPacket[]>("SELECT * FROM categories ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.error("❌ Erreur getCategories:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// 🔹 Ajouter une catégorie
export const addCategory = async (req: Request, res: Response) => {
  const { name, icon, color, type } = req.body;
  try {
    await db.query(
      "INSERT INTO categories (name, icon, color, type) VALUES (?, ?, ?, ?)",
      [name, icon, color, type]
    );
    res.json({ message: "Catégorie ajoutée ✅" });
  } catch (error) {
    console.error("❌ Erreur addCategory:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// 🔹 Supprimer une catégorie (si non utilisée)
export const deleteCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const [used] = await db.query<RowDataPacket[]>(
      "SELECT COUNT(*) AS count FROM transactions WHERE category_id = ?",
      [id]
    );
    if (used[0].count > 0) {
      return res.status(400).json({ message: "Catégorie utilisée, suppression impossible." });
    }

    await db.query("DELETE FROM categories WHERE id = ?", [id]);
    res.json({ message: "Catégorie supprimée ✅" });
  } catch (error) {
    console.error("❌ Erreur deleteCategory:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
