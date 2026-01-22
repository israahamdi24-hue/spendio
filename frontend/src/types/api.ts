/**
 * Types partagés pour l'API Frontend-Backend
 * Ces types doivent correspondre à la structure du backend
 */

// ========== USER ==========
export interface User {
  id: number;
  email: string;
  name: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
}

// ========== BUDGET ==========
export interface Budget {
  id: number;
  user_id: number;
  month: string;
  amount: number; // limit
  spent: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface BudgetPayload {
  user_id: number;
  month: string;
  amount: number;
}

// ========== CATEGORY ==========
export interface Category {
  id: number;
  user_id: number;
  name: string;
  color: string;
  budget?: number;
  total: number; // spent total
  count: number; // number of transactions
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryPayload {
  name: string;
  color: string;
  budget?: number;
}

// ========== TRANSACTION ==========
export interface Transaction {
  id: number;
  user_id: number;
  category_id: number;
  amount: number;
  description: string;
  type: 'income' | 'expense';
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TransactionPayload {
  category_id: number;
  amount: number;
  description: string;
  type: 'income' | 'expense';
  date: string;
}

// ========== API RESPONSE ==========
export interface ApiResponse<T> {
  success?: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  response?: {
    status: number;
    data: {
      message: string;
      error?: string;
    };
  };
  message: string;
}
