import { z } from 'zod';

export const createExpenseSchema = z.object({
  amount: z.number().int().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  categoryId: z.string().uuid().optional(),
  notes: z.string().max(500).optional(),
  recurrencePeriod: z.enum(['once', 'weekly', 'biweekly', 'monthly', 'yearly']).default('once'),
});

export const updateExpenseSchema = z.object({
  amount: z.number().int().positive().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  categoryId: z.string().uuid().optional().nullable(),
  notes: z.string().max(500).optional().nullable(),
  recurrencePeriod: z.enum(['once', 'weekly', 'biweekly', 'monthly', 'yearly']).optional(),
});

export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
export type UpdateExpenseInput = z.infer<typeof updateExpenseSchema>;
