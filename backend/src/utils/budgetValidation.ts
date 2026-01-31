import { z } from 'zod';

export const setBudgetSchema = z.object({
  categoryId: z.string().uuid(),
  amount: z.number().int().positive(),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2020).max(2100),
});

export const getBudgetsQuerySchema = z.object({
  month: z.number().int().min(1).max(12).optional(),
  year: z.number().int().min(2020).max(2100).optional(),
});

export type SetBudgetInput = z.infer<typeof setBudgetSchema>;
export type GetBudgetsQuery = z.infer<typeof getBudgetsQuerySchema>;
