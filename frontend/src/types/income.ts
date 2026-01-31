export interface Income {
  id: string;
  amount: number;
  date: string;
  source: string | null;
  notes: string | null;
  createdAt: string;
}

export interface CreateIncomeInput {
  amount: number;
  date: string;
  source?: string;
  notes?: string;
}

export interface UpdateIncomeInput {
  amount?: number;
  date?: string;
  source?: string | null;
  notes?: string | null;
}
