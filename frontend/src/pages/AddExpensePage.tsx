import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import type { Category } from '../types/category';
import Navigation from '../components/Navigation';

export default function AddExpensePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [categoryId, setCategoryId] = useState('');
  const [categoryExpanded, setCategoryExpanded] = useState(true);
  const [description, setDescription] = useState('');
  const [showDescription, setShowDescription] = useState(false);
  const [recurrencePeriod, setRecurrencePeriod] = useState<'once' | 'weekly' | 'biweekly' | 'monthly' | 'yearly'>('once');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get<{ categories: Category[] }>('/api/categories');
      setCategories(data.categories);
    } catch (err) {
      setError('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/api/expenses', {
        amount: parseInt(amount),
        date,
        categoryId: categoryId || undefined,
        notes: description || undefined,
        recurrencePeriod,
      });

      navigate('/expenses');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create expense');
    } finally {
      setSubmitting(false);
    }
  };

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

      <main className="max-w-2xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!categoryExpanded && categoryId ? (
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
                      style={{ backgroundColor: categories.find(c => c.id === categoryId)?.color }}
                    />
                    <span className="text-sm text-white">
                      {categories.find(c => c.id === categoryId)?.name}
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
                      setCategoryId(cat.id);
                      setCategoryExpanded(false);
                    }}
                    style={{ 
                      backgroundColor: categoryId === cat.id ? cat.color : 'transparent',
                      borderBottomColor: '#3a3a3a'
                    }}
                    className="w-full p-3 border-b last:border-b-0 text-left transition-colors hover:bg-gray-800"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className={`text-sm ${categoryId === cat.id ? 'text-black font-medium' : 'text-white'}`}>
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
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
              className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
              placeholder="Amount ($)"
              inputMode="decimal"
            />

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
              className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
            />

            <select
              value={recurrencePeriod}
              onChange={(e) => setRecurrencePeriod(e.target.value as any)}
              style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
              className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
            >
              <option value="once">Doesn't repeat</option>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>

            {showDescription ? (
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
                placeholder="Description (optional)"
                autoFocus
              />
            ) : (
              <button
                type="button"
                onClick={() => setShowDescription(true)}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="w-full text-left px-4 py-3 border rounded-lg text-gray-400 hover:text-[#00d9a3] hover:border-[#00d9a3] transition-colors"
              >
                + Add description
              </button>
            )}

            <div className="flex space-x-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                style={{ backgroundColor: '#00d9a3' }}
                className="px-4 py-2 rounded-lg text-black font-medium hover:opacity-90 transition-opacity"
              >
                {submitting ? 'Adding...' : 'Add Expense'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/expenses')}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="px-6 py-3 border rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
