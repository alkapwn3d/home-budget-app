import { useState, useEffect } from 'react';
import api from '../utils/api';
import type { Budget } from '../types/budget';
import Navigation from '../components/Navigation';

export default function OverviewPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const { data } = await api.get<{ budgets: Budget[] }>(`/api/budgets?month=${currentMonth}&year=${currentYear}`);
      setBudgets(data.budgets);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const totalRemaining = totalBudget - totalSpent;

  if (loading) {
    return (
      <div className="min-h-screen pb-20 md:pb-0 flex items-center justify-center" style={{ backgroundColor: '#0a0a0a' }}>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-4 border-gray-600 border-t-[#00d9a3] rounded-full animate-spin"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0" style={{ backgroundColor: '#0a0a0a' }}>
      <Navigation />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          <h2 className="text-xl font-bold text-white mb-4">
            {new Date(currentYear, currentMonth - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>

          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border rounded-lg p-4">
              <p className="text-gray-400 text-sm">Budget</p>
              <p className="text-white text-2xl font-bold">${totalBudget}</p>
            </div>
            <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border rounded-lg p-4">
              <p className="text-gray-400 text-sm">Spent</p>
              <p className="text-white text-2xl font-bold">${totalSpent}</p>
            </div>
            <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border rounded-lg p-4">
              <p className="text-gray-400 text-sm">Remaining</p>
              <p className="text-2xl font-bold" style={{ color: totalRemaining >= 0 ? '#00d9a3' : '#f87171' }}>
                ${totalRemaining}
              </p>
            </div>
          </div>

          {/* Budget breakdown */}
          {budgets.length === 0 ? (
            <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border-2 border-dashed rounded-lg p-8 text-center">
              <p className="text-gray-500">No budgets set for this month</p>
            </div>
          ) : (
            <div className="space-y-3">
              {budgets.map(budget => {
                const percentage = (budget.spent / budget.amount) * 100;
                const isOverBudget = budget.spent > budget.amount;

                return (
                  <div
                    key={budget.id}
                    style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }}
                    className="border rounded-lg p-4"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: budget.category.color }}
                        />
                        <span className="text-white font-medium">{budget.category.name}</span>
                      </div>
                      <span className={`font-medium ${isOverBudget ? 'text-red-400' : 'text-gray-400'}`}>
                        ${budget.spent} / ${budget.amount}
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${Math.min(percentage, 100)}%`,
                          backgroundColor: isOverBudget ? '#f87171' : '#00d9a3',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
