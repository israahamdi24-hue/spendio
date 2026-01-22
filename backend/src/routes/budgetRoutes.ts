import express from "express";
import {
  getBudgets,
  getMonthlyBudget,
  saveBudget,
  getBudgetHistory,
} from "../controllers/budgetController";
import { verifyToken } from "../middleware/auth";

const router = express.Router();

router.get("/", getBudgets);
router.get("/:userId/:month", getMonthlyBudget);
router.post("/", saveBudget);
router.get("/history/:userId", getBudgetHistory);

export default router;
