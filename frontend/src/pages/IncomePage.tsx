import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import type { Income } from '../types/income';
import Navigation from '../components/Navigation';

export default function IncomePage() {
  const [income, setIncome] = useState<Income[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchIncome();
  }, []);

  const fetchIncome = async () => {
    try {
      const { data } = await api.get<{ income: Income[] }>('/api/income');
      setIncome(data.income);
    } catch (err) {
      setError('Failed to load income');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this income entry?')) return;

    try {
      await api.delete(`/api/income/${id}`);
      setIncome(income.filter(i => i.id !== id));
    } catch (err) {
      setError('Failed to delete income');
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

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Income</h2>
            <Link
              to="/income/add"
              style={{ backgroundColor: '#00d9a3' }}
              className="px-4 py-2 rounded-lg text-black font-medium hover:opacity-90 transition-opacity"
            >
              + Add
            </Link>
          </div>

          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {income.length === 0 ? (
            <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border-2 border-dashed rounded-lg p-8 text-center">
              <p className="text-gray-500">No income entries yet</p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 240px)' }}>
              {income.map(item => (
                <div
                  key={item.id}
                  style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }}
                  className="border rounded-lg p-4 flex justify-between items-center"
                >
                  <div>
                    <p className="text-white font-medium">${item.amount}</p>
                    <p className="text-gray-400 text-sm">
                      {new Date(item.date).toLocaleDateString()}
                      {item.source && ` • ${item.source}`}
                    </p>
                    {item.notes && (
                      <p className="text-gray-500 text-sm mt-1">{item.notes}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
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
