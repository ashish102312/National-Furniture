import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

const EMPTY_CATEGORY = {
  name: '',
  slug: '',
  itemCountLabel: '',
  description: '',
  image: '',
  active: true,
  sortOrder: 0,
};

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CATEGORY);
  const [feedback, setFeedback] = useState({ type: 'idle', message: '' });

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await api.adminGetCategories();
      setCategories(res.data || []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setFeedback({ type: 'idle', message: '' });
    try {
      const payload = { ...form, sortOrder: Number(form.sortOrder) || 0 };
      if (editingId) {
        await api.adminUpdateCategory(editingId, payload);
        setFeedback({ type: 'success', message: 'Category updated.' });
      } else {
        await api.adminCreateCategory(payload);
        setFeedback({ type: 'success', message: 'Category created.' });
      }
      setShowForm(false);
      await loadCategories();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await api.adminDeleteCategory(id);
      setFeedback({ type: 'success', message: `Deleted "${name}".` });
      await loadCategories();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const inputClass =
    'w-full bg-ivory border border-hairline px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-teak';

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between pb-5 border-b border-hairline">
        <div>
          <p className="eyebrow text-teak">Room Suites</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">Categories</h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_CATEGORY);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Category</span>
        </button>
      </div>

      {feedback.type !== 'idle' && (
        <div
          className={`p-3.5 border text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'border-sage/40 bg-sage/10 text-charcoal'
              : 'border-red-700/30 bg-red-50 text-red-900'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSave} className="bg-alabaster border border-hairline p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-hairline">
            <h3 className="font-editorial text-2xl text-charcoal">
              {editingId ? 'Edit Category' : 'New Category'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)}>
              <X className="w-4 h-4 text-muted" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">Name *</label>
              <input
                required
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Item Count Label
              </label>
              <input
                placeholder="e.g. 24 Pieces"
                className={inputClass}
                value={form.itemCountLabel}
                onChange={(e) => setForm({ ...form, itemCountLabel: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Sort Order
              </label>
              <input
                type="number"
                className={inputClass}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone mb-1">Image URL</label>
            <input
              className={inputClass}
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone mb-1">
              Description
            </label>
            <textarea
              rows={2}
              className={inputClass}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
              className="accent-teak"
            />
            <span>Active</span>
          </label>

          <button
            type="submit"
            className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.14em]"
          >
            Save Category
          </button>
        </form>
      )}

      <div className="bg-alabaster border border-hairline overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hairline bg-linen/50 text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Label</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {loading ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-stone">
                  Loading categories...
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat._id}>
                  <td className="p-4 font-medium text-charcoal">{cat.name}</td>
                  <td className="p-4 text-xs text-muted">{cat.slug}</td>
                  <td className="p-4 text-stone">{cat.itemCountLabel || '—'}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 text-xs uppercase border border-hairline bg-linen">
                      {cat.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(cat._id);
                        setForm({
                          name: cat.name,
                          slug: cat.slug,
                          itemCountLabel: cat.itemCountLabel || '',
                          description: cat.description || '',
                          image: cat.image || '',
                          active: Boolean(cat.active),
                          sortOrder: cat.sortOrder ?? 0,
                        });
                        setShowForm(true);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-hairline text-xs"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat._id, cat.name)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-red-200 text-xs text-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
