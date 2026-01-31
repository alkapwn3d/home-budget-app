import { z } from 'zod';

export const createIncomeSchema = z.object({
  amount: z.number().int().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  source: z.string().max(255).optional(),
  notes: z.string().max(500).optional(),
});

export const updateIncomeSchema = z.object({
  amount: z.number().int().positive().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  source: z.string().max(255).optional().nullable(),
  notes: z.string().max(500).optional().nullable(),
});

export type CreateIncomeInput = z.infer<typeof createIncomeSchema>;
export type UpdateIncomeInput = z.infer<typeof updateIncomeSchema>;
