import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import type { Expense } from '../types/expense';
import Navigation from '../components/Navigation';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const { data } = await api.get<{ expenses: Expense[] }>('/api/expenses');
      setExpenses(data.expenses);
    } catch (err) {
      setError('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this expense?')) return;

    try {
      await api.delete(`/api/expenses/${id}`);
      setExpenses(expenses.filter(e => e.id !== id));
    } catch (err) {
      setError('Failed to delete expense');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-20 md:pb-0 flex items-center justify-center" style={{ backgroundColor: '#0a0a0a' }}>
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0" style={{ backgroundColor: '#0a0a0a' }}>
      <Navigation />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          <Link
            to="/expenses/add"
            style={{ backgroundColor: '#00d9a3' }}
            className="block w-full py-4 rounded-lg text-black font-medium text-lg text-center hover:opacity-90 transition-opacity mb-6"
          >
            + Add Expense
          </Link>

          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {expenses.length === 0 ? (
            <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border-2 border-dashed rounded-lg p-8 text-center">
              <p className="text-gray-500">No expenses yet</p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 240px)' }}>
              {expenses.map(expense => (
                <div
                  key={expense.id}
                  style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }}
                  className="border rounded-lg p-4 flex justify-between items-center"
                >
                  <div className="flex items-center space-x-4">
                    {expense.category && (
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: expense.category.color }}
                      />
                    )}
                    <div>
                      <p className="text-white font-medium">${expense.amount}</p>
                      <p className="text-gray-400 text-sm">
                        {new Date(expense.date).toLocaleDateString()} 
                        {expense.category && ` • ${expense.category.name}`}
                      </p>
                      {expense.notes && (
                        <p className="text-gray-500 text-sm mt-1">{expense.notes}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(expense.id)}
                    className="text-gray-500 hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
