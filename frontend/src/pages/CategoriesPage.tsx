import { useState, useEffect } from 'react';
import api from '../utils/api';
import type { Category } from '../types/category';
import Navigation from '../components/Navigation';

const COLOR_PALETTE = [
  '#EF4444', // red
  '#F59E0B', // orange
  '#10B981', // green
  '#14B8A6', // teal
  '#3B82F6', // blue
  '#8B5CF6', // purple
  '#EC4899', // pink
  '#F97316', // orange-red
  '#06B6D4', // cyan
  '#A855F7', // violet
  '#6B7280', // gray
  '#84CC16', // lime
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [parentId, setParentId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#00d9a3');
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

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await api.put(`/api/categories/${editingId}`, { name, color });
      } else {
        await api.post('/api/categories', { name, color, parentId });
      }
      
      await fetchCategories();
      setShowAdd(false);
      setEditingId(null);
      setParentId(null);
      setName('');
      setColor('#00d9a3');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save category');
    }
  };

  const handleAddSubcategory = (parent: Category) => {
    setParentId(parent.id);
    setColor(parent.color);
    setName('');
    setShowAdd(true);
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setName(category.name);
    setColor(category.color);
    setShowAdd(true);
  };

  const handleCancel = () => {
    setShowAdd(false);
    setEditingId(null);
    setParentId(null);
    setName('');
    setColor('#00d9a3');
  };

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedIds);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedIds(newExpanded);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category? This will also remove it from any expenses.')) return;

    try {
      await api.delete(`/api/categories/${id}`);
      setCategories(categories.filter(c => c.id !== id));
    } catch (err) {
      setError('Failed to delete category');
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
          <button
            onClick={() => showAdd ? handleCancel() : setShowAdd(true)}
            style={{ backgroundColor: '#00d9a3' }}
            className="w-full py-4 rounded-lg text-black font-medium text-lg hover:opacity-90 transition-opacity mb-6"
          >
            {showAdd ? 'Cancel' : '+ Add Category'}
          </button>

          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {showAdd && (
            <form onSubmit={handleAdd} className="mb-6 p-4 rounded-lg space-y-4" style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a', border: '1px solid' }}>
              {parentId && (
                <div className="text-sm text-gray-400">
                  Adding subcategory to: {categories.find(c => c.id === parentId)?.name}
                </div>
              )}
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
                className="block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00d9a3] text-white"
                placeholder={parentId ? "Subcategory name" : "Category name"}
              />
              <div className="grid grid-cols-6 md:grid-cols-12 gap-3">
                {COLOR_PALETTE.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className="w-full aspect-square rounded-lg transition-transform hover:scale-110"
                    style={{ 
                      backgroundColor: c,
                      border: color === c ? '3px solid white' : '1px solid #3a3a3a'
                    }}
                  />
                ))}
              </div>
              <button
                type="submit"
                style={{ backgroundColor: '#00d9a3' }}
                className="w-full py-3 rounded-lg text-black font-medium hover:opacity-90 transition-opacity"
              >
                {editingId ? 'Update' : parentId ? 'Add Subcategory' : 'Add Category'}
              </button>
            </form>
          )}

          <div className="space-y-3">
            {categories.filter(c => !c.parentId).map(category => {
              const hasSubcategories = categories.some(c => c.parentId === category.id);
              const isExpanded = expandedIds.has(category.id);
              const subcategoryCount = categories.filter(c => c.parentId === category.id).length;
              
              return (
                <div key={category.id}>
                  {/* Parent Category */}
                  <div
                    style={{ backgroundColor: '#1a1a1a', borderColor: '#3a3a3a' }}
                    className="border rounded-lg p-4 cursor-pointer hover:border-gray-500 transition-colors group"
                  >
                    <div 
                      className="flex justify-between items-center"
                      onClick={() => hasSubcategories && toggleExpanded(category.id)}
                    >
                      <div className="flex items-center space-x-4">
                        {hasSubcategories && (
                          <div className="flex items-center space-x-2">
                            <svg 
                              className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            <span className="text-xs text-gray-500">{subcategoryCount}</span>
                          </div>
                        )}
                        <div
                          className="w-6 h-6 rounded-full flex-shrink-0"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="text-white font-medium">{category.name}</span>
                      </div>
                      <div 
                        className="md:opacity-0 md:group-hover:opacity-100 flex items-center space-x-2 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => handleAddSubcategory(category)}
                          style={{ backgroundColor: '#2a2a2a', borderColor: '#00d9a3' }}
                          className="p-2 border rounded-lg text-[#00d9a3] hover:bg-[#00d9a3] hover:text-black transition-colors"
                          title="Add subcategory"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleEdit(category)}
                          style={{ backgroundColor: '#2a2a2a', borderColor: '#00d9a3' }}
                          className="p-2 border rounded-lg text-[#00d9a3] hover:bg-[#00d9a3] hover:text-black transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          style={{ backgroundColor: '#2a2a2a', borderColor: '#ef4444' }}
                          className="p-2 border rounded-lg text-red-400 hover:bg-red-400 hover:text-black transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Subcategories */}
                    {isExpanded && categories.filter(c => c.parentId === category.id).map(sub => (
                      <div
                        key={sub.id}
                        onClick={() => setSelectedId(selectedId === sub.id ? null : sub.id)}
                        className="ml-10 mt-3 py-2 flex justify-between items-center cursor-pointer hover:text-white transition-colors group/sub"
                      >
                        <span className="text-gray-300 text-sm">{sub.name}</span>
                        {(selectedId === sub.id || window.innerWidth >= 768) && (
                          <div className="md:opacity-0 md:group-hover/sub:opacity-100 flex items-center space-x-2 transition-opacity" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => handleEdit(sub)}
                              style={{ backgroundColor: '#2a2a2a', borderColor: '#00d9a3' }}
                              className="p-1.5 border rounded text-[#00d9a3] hover:bg-[#00d9a3] hover:text-black transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete(sub.id)}
                              style={{ backgroundColor: '#2a2a2a', borderColor: '#ef4444' }}
                              className="p-1.5 border rounded text-red-400 hover:bg-red-400 hover:text-black transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
