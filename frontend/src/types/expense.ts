import type { Category } from './category';

export interface Expense {
  id: string;
  amount: number;
  date: string;
  categoryId: string | null;
  notes: string | null;
  recurrencePeriod: 'once' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
  createdAt: string;
  category?: Category;
}

export interface CreateExpenseInput {
  amount: number;
  date: string;
  categoryId?: string;
  notes?: string;
  recurrencePeriod?: 'once' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
}

export interface UpdateExpenseInput {
  amount?: number;
  date?: string;
  categoryId?: string | null;
  notes?: string | null;
  recurrencePeriod?: 'once' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
}
