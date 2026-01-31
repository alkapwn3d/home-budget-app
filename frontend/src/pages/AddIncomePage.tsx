import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navigation from '../components/Navigation';

export default function AddIncomePage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [source, setSource] = useState('');
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/api/income', {
        amount: parseInt(amount),
        date,
        source: source || undefined,
        notes: notes || undefined,
      });

      navigate('/income');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create income');
    } finally {
      setSubmitting(false);
    }
  };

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
            <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
              className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
              placeholder="Source (e.g., Salary, Freelance)"
            />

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

            {showNotes ? (
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
                placeholder="Notes (optional)"
                autoFocus
              />
            ) : (
              <button
                type="button"
                onClick={() => setShowNotes(true)}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="w-full text-left px-4 py-3 border rounded-lg text-gray-400 hover:text-[#00d9a3] hover:border-[#00d9a3] transition-colors"
              >
                + Add notes
              </button>
            )}

            <div className="flex space-x-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                style={{ backgroundColor: '#00d9a3' }}
                className="px-4 py-2 rounded-lg text-black font-medium hover:opacity-90 transition-opacity"
              >
                {submitting ? 'Adding...' : 'Add Income'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/income')}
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
