import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/database";
import { User } from "../models/User";

export const registerUser = async (userData: User) => {
  const { name, email, password, role } = userData;

  if (!name || !email || !password) {
    throw new Error("Tous les champs sont obligatoires");
  }

  const connection = await db.getConnection();
  try {
    const [existing] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);
    if ((existing as any).length > 0) {
      throw new Error("Email déjà utilisé");
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    await connection.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, role || "user"]
    );

    return { message: "Utilisateur créé avec succès" };
  } finally {
    connection.release();
  }
};

export const loginUser = async (email: string, password: string) => {
  const connection = await db.getConnection();
  try {
    const [result] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);

    if ((result as any).length === 0) {
      throw new Error("Utilisateur non trouvé");
    }

    const user = (result as any)[0];
    const isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) {
      throw new Error("Mot de passe incorrect");
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    return { token, user: { id: user.id, name: user.name, role: user.role } };
  } finally {
    connection.release();
  }
};
