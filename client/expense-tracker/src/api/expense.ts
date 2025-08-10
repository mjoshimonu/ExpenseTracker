import { apiClient } from "./client";
import { Expense } from "../types";
export const getExpenses = () => apiClient.get<Expense[]>("/api/expenses").then(r => r.data);
export const createExpense = (e: Omit<Expense, "id">) => apiClient.post<Expense>("/api/expenses", e).then(r => r.data);
export const updateExpense = (id: number, e: Omit<Expense, "id">) =>
apiClient.put<void>(`/api/expenses/${id}`, { id, ...e }).then(r => r.data);

export const deleteExpense = (id: number) =>
apiClient.delete<void>(`/api/expenses/${id}`).then(r => r.data);