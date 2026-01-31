import type { Category } from './category';

export interface Budget {
  id: string;
  categoryId: string;
  amount: number;
  month: number;
  year: number;
  spent: number;
  remaining: number;
  category: Category;
}

export interface SetBudgetInput {
  categoryId: string;
  amount: number;
  month: number;
  year: number;
}
