import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0a0a' }}>
      <nav style={{ backgroundColor: '#1a1a1a', borderBottom: '1px solid #3a3a3a' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-white">Bellbooks</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">
                Welcome, <span className="text-white">{user?.username.charAt(0).toUpperCase() + user?.username.slice(1)}</span>
              </span>
              <button
                onClick={logout}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white border rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }} className="border-2 border-dashed rounded-lg h-96 flex items-center justify-center">
            <p className="text-gray-500">Dashboard content coming soon...</p>
          </div>
        </div>
      </main>
    </div>
  );
}
