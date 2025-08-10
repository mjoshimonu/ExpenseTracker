import{z} from "zod";

export const expenseSchema = z.object({
description: z.string().min(1, "Description is required"),
amount: z.number().nonnegative("Amount must be a non-negative number"),
date: z.string().refine((date) => !isNaN(Date.parse(date)),"Invalid date format"),
category: z.string().min(1, "Category is required")

});

export type ExpenseForm = z.infer<typeof expenseSchema>;