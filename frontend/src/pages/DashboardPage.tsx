import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import type { Budget } from '../types/budget';
import type { Category } from '../types/category';
import Navigation from '../components/Navigation';

export default function DashboardPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSetBudget, setShowSetBudget] = useState(false);
  const [categoryExpanded, setCategoryExpanded] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [budgetAmount, setBudgetAmount] = useState('');
  const [error, setError] = useState('');

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [budgetsRes, categoriesRes] = await Promise.all([
        api.get<{ budgets: Budget[] }>(`/api/budgets?month=${currentMonth}&year=${currentYear}`),
        api.get<{ categories: Category[] }>('/api/categories'),
      ]);
      setBudgets(budgetsRes.data.budgets);
      setCategories(categoriesRes.data.categories.filter(c => !c.parentId)); // Only parent categories
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSetBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await api.post('/api/budgets', {
        categoryId: selectedCategory,
        amount: parseInt(budgetAmount),
        month: currentMonth,
        year: currentYear,
      });

      await fetchData();
      setShowSetBudget(false);
      setSelectedCategory('');
      setBudgetAmount('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to set budget');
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
          {!showSetBudget ? (
            <button
              onClick={() => setShowSetBudget(true)}
              style={{ backgroundColor: '#00d9a3' }}
              className="w-full py-4 rounded-lg text-black font-medium text-lg hover:opacity-90 transition-opacity mb-6"
            >
              + Set Budget
            </button>
          ) : (
            <div className="flex space-x-3 mb-6">
              <button
                type="submit"
                form="budget-form"
                style={{ backgroundColor: '#00d9a3' }}
                className="flex-1 py-4 rounded-lg text-black font-medium text-lg hover:opacity-90 transition-opacity"
              >
                Done
              </button>
              <button
                onClick={() => setShowSetBudget(false)}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="flex-1 py-4 border rounded-lg text-white font-medium text-lg hover:border-gray-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}

          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {showSetBudget && (
            <form id="budget-form" onSubmit={handleSetBudget} className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a', border: '1px solid' }}>
              <div className="space-y-4">
                {!categoryExpanded && selectedCategory ? (
                  <button
                    type="button"
                    onClick={() => setCategoryExpanded(true)}
                    style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                    className="w-full p-3 border rounded-lg text-left transition-colors hover:border-gray-500"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: categories.find(c => c.id === selectedCategory)?.color }}
                        />
                        <span className="text-sm text-white">
                          {categories.find(c => c.id === selectedCategory)?.name}
                        </span>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>
                ) : (
                  <div className="max-h-48 overflow-y-auto border rounded-lg custom-scrollbar" style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}>
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setCategoryExpanded(false);
                        }}
                        style={{ 
                          backgroundColor: selectedCategory === cat.id ? cat.color : 'transparent',
                          borderBottomColor: '#3a3a3a'
                        }}
                        className="w-full p-3 border-b last:border-b-0 text-left transition-colors hover:bg-gray-800"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-4 h-4 rounded-full flex-shrink-0"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className={`text-sm ${selectedCategory === cat.id ? 'text-black font-medium' : 'text-white'}`}>
                            {cat.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                <input
                  type="number"
                  required
                  min="1"
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(e.target.value)}
                  style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                  className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
                  placeholder="Budget amount ($)"
                />
              </div>
            </form>
          )}

          {/* Budget list */}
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
