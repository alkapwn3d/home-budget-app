import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navigation() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <>
      {/* Desktop Navigation */}
      <nav style={{ backgroundColor: '#1a1a1a', borderBottom: '1px solid #3a3a3a' }} className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <span className="text-xl font-bold" style={{ color: '#00d9a3' }}>
                Bellbooks
              </span>
              <div className="flex space-x-4">
                <Link
                  to="/overview"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive('/overview') ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  style={isActive('/overview') ? { backgroundColor: '#2a2a2a' } : {}}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Overview</span>
                </Link>
                <Link
                  to="/dashboard"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive('/dashboard') ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  style={isActive('/dashboard') ? { backgroundColor: '#2a2a2a' } : {}}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Budget</span>
                </Link>
                <Link
                  to="/expenses"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive('/expenses') ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  style={isActive('/expenses') ? { backgroundColor: '#2a2a2a' } : {}}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Expenses</span>
                </Link>
                <Link
                  to="/categories"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive('/categories') ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  style={isActive('/categories') ? { backgroundColor: '#2a2a2a' } : {}}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  <span>Categories</span>
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">
                <span className="text-white">{user?.username.charAt(0).toUpperCase() + user?.username.slice(1)}</span>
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

      {/* Mobile Top Bar */}
      <div style={{ backgroundColor: '#1a1a1a', borderBottom: '1px solid #3a3a3a' }} className="md:hidden">
        <div className="px-4 h-14 flex items-center justify-between">
          <span className="text-lg font-bold" style={{ color: '#00d9a3' }}>
            Bellbooks
          </span>
          <button
            onClick={logout}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav style={{ backgroundColor: '#1a1a1a', borderTop: '1px solid #3a3a3a' }} className="fixed bottom-0 left-0 right-0 md:hidden z-50">
        <div className="flex justify-around items-center h-16">
          <Link
            to="/overview"
            className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
            style={isActive('/overview') ? { color: '#00d9a3' } : { color: '#9ca3af' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span className="text-xs mt-1">Overview</span>
          </Link>
          <Link
            to="/dashboard"
            className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
            style={isActive('/dashboard') ? { color: '#00d9a3' } : { color: '#9ca3af' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-xs mt-1">Budget</span>
          </Link>
          <Link
            to="/expenses"
            className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
            style={isActive('/expenses') ? { color: '#00d9a3' } : { color: '#9ca3af' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs mt-1">Expenses</span>
          </Link>
          <Link
            to="/categories"
            className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
            style={isActive('/categories') ? { color: '#00d9a3' } : { color: '#9ca3af' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span className="text-xs mt-1">Categories</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
