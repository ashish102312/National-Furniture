import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
import { formatINR } from '../../utils/formatters';
import { AdminTableRowsSkeleton } from '../../components/skeletons/AdminSkeletons';

const EMPTY_FORM = {
  name: '',
  sku: '',
  category: '',
  collection: '',
  shortDescription: '',
  description: '',
  price: '',
  compareAtPrice: '',
  imageUrl: '',
  materials: '',
  dimensions: '',
  extraImages: [],
  finishOptions: '',
  stockStatus: 'made-to-order',
  leadTime: '4–6 weeks bespoke crafting',
  featured: false,
  active: true,
  sortOrder: 0,
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [feedback, setFeedback] = useState({ type: 'idle', message: '' });

  const loadData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        api.adminGetProducts({ limit: 50 }),
        api.adminGetCategories(),
      ]);
      setProducts(prodRes.data?.items || []);
      setCategories(catRes.data || []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?._id || '' });
    setShowForm(true);
    setFeedback({ type: 'idle', message: '' });
  };

  const openEdit = (prod) => {
    setEditingId(prod._id);
    setForm({
      name: prod.name || '',
      sku: prod.sku || '',
      category: prod.category?._id || prod.category || '',
      collection: prod.collection || '',
      shortDescription: prod.shortDescription || '',
      description: prod.description || '',
      price: prod.price ?? '',
      compareAtPrice: prod.compareAtPrice ?? '',
      imageUrl: prod.images?.[0]?.url || '',
      extraImages: (prod.images || []).slice(1).map((img) => img.url).filter(Boolean),
      materials: (prod.materials || []).join(', '),
      dimensions: prod.dimensions || '',
      finishOptions: (prod.finishOptions || []).join(', '),
      stockStatus: prod.stockStatus || 'made-to-order',
      leadTime: prod.leadTime || '',
      featured: Boolean(prod.featured),
      active: Boolean(prod.active),
      sortOrder: prod.sortOrder ?? 0,
    });
    setShowForm(true);
    setFeedback({ type: 'idle', message: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFeedback({ type: 'idle', message: '' });

    const payload = {
      name: form.name,
      sku: form.sku,
      category: form.category,
      collection: form.collection,
      shortDescription: form.shortDescription,
      description: form.description,
      price: form.price === '' ? null : Number(form.price),
      compareAtPrice: form.compareAtPrice === '' ? null : Number(form.compareAtPrice),
      images: [
        ...(form.imageUrl ? [{ url: form.imageUrl, alt: form.name, isPrimary: true }] : []),
        ...(form.extraImages || [])
          .filter(Boolean)
          .map((url, idx) => ({ url, alt: `${form.name} view ${idx + 2}`, isPrimary: false })),
      ],
      materials: form.materials
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      dimensions: form.dimensions,
      finishOptions: form.finishOptions
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      stockStatus: form.stockStatus,
      leadTime: form.leadTime,
      featured: Boolean(form.featured),
      active: Boolean(form.active),
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      if (editingId) {
        await api.adminUpdateProduct(editingId, payload);
        setFeedback({ type: 'success', message: 'Product updated successfully.' });
      } else {
        await api.adminCreateProduct(payload);
        setFeedback({ type: 'success', message: 'New product created successfully.' });
      }
      setShowForm(false);
      await loadData();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" permanently?`)) return;
    try {
      await api.adminDeleteProduct(id);
      setFeedback({ type: 'success', message: `Deleted "${name}".` });
      await loadData();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const inputClass =
    'w-full bg-ivory border border-hairline px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-teak';

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-hairline">
        <div>
          <p className="eyebrow text-teak">Catalogue Management</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">Products</h2>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Product</span>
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
              {editingId ? 'Edit Product' : 'Create Product'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1.5 text-muted hover:text-charcoal"
              aria-label="Close product form"
            >
              <X className="w-4 h-4" />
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
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">SKU *</label>
              <input
                required
                className={inputClass}
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">Category *</label>
              <select
                required
                className={inputClass}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Price (INR, optional)
              </label>
              <input
                type="number"
                className={inputClass}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Collection
              </label>
              <input
                className={inputClass}
                value={form.collection}
                onChange={(e) => setForm({ ...form, collection: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Stock Status
              </label>
              <select
                className={inputClass}
                value={form.stockStatus}
                onChange={(e) => setForm({ ...form, stockStatus: e.target.value })}
              >
                <option value="made-to-order">Made to Order</option>
                <option value="in-stock">Studio Ready</option>
                <option value="limited">Limited Edition</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Primary Image URL (or Browse from Device)
              </label>
              <div className="flex gap-2">
                <input
                  className={inputClass}
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://... or upload from device"
                />
                <label className="shrink-0 px-3 py-2 bg-charcoal text-ivory text-xs uppercase tracking-wider cursor-pointer hover:bg-teak-dark flex items-center">
                  <span>Browse</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = async () => {
                        try {
                          const res = await api.adminUploadImage(reader.result);
                          if (res?.data?.url) {
                            setForm((prev) => ({ ...prev, imageUrl: res.data.url }));
                          }
                        } catch (err) {
                          setError(err.message || 'Image upload failed.');
                        }
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Additional Angle / View Images
              </label>
              <div className="flex gap-2 mb-2">
                <label className="px-3 py-2 bg-ivory border border-hairline text-xs uppercase tracking-wider text-charcoal cursor-pointer hover:border-teak flex items-center">
                  <span>+ Upload Angle from Device</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      files.forEach((file) => {
                        const reader = new FileReader();
                        reader.onload = async () => {
                          try {
                            const res = await api.adminUploadImage(reader.result);
                            if (res?.data?.url) {
                              setForm((prev) => ({
                                ...prev,
                                extraImages: [...(prev.extraImages || []), res.data.url],
                              }));
                            }
                          } catch (err) {
                            setFeedback({ type: 'error', message: err.message || 'Angle upload failed.' });
                          }
                        };
                        reader.readAsDataURL(file);
                      });
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const url = window.prompt('Paste angle image URL:');
                    if (url && url.trim()) {
                      setForm((prev) => ({
                        ...prev,
                        extraImages: [...(prev.extraImages || []), url.trim()],
                      }));
                    }
                  }}
                  className="px-3 py-2 bg-ivory border border-hairline text-xs uppercase tracking-wider text-charcoal hover:border-teak"
                >
                  + Add URL
                </button>
              </div>
              {form.extraImages?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.extraImages.map((url, idx) => (
                    <div key={`${url}-${idx}`} className="relative w-14 h-14 border border-hairline bg-ivory overflow-hidden">
                      <img src={url} alt={`Angle ${idx + 2}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            extraImages: prev.extraImages.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label="Remove angle"
                        className="absolute top-0 right-0 bg-charcoal/80 text-ivory text-[10px] px-1 leading-tight"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Dimensions
              </label>
              <input
                className={inputClass}
                value={form.dimensions}
                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Materials (comma separated)
              </label>
              <input
                className={inputClass}
                value={form.materials}
                onChange={(e) => setForm({ ...form, materials: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone mb-1">
                Finish Options (comma separated)
              </label>
              <input
                className={inputClass}
                value={form.finishOptions}
                onChange={(e) => setForm({ ...form, finishOptions: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone mb-1">
              Short Description
            </label>
            <input
              className={inputClass}
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone mb-1">
              Full Description
            </label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="accent-teak"
              />
              <span>Featured on Homepage</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="accent-teak"
              />
              <span>Active (Visible in Public Catalogue)</span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark"
            >
              {editingId ? 'Save Changes' : 'Create Product'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 border border-hairline text-xs uppercase tracking-[0.14em]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-alabaster border border-hairline overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hairline bg-linen/50 text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">State</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {loading ? (
              <AdminTableRowsSkeleton rows={6} cols={5} label="Loading products" />
            ) : (
              products.map((prod) => (
                <tr key={prod._id} className="hover:bg-ivory/60">
                  <td className="p-4">
                    <p className="font-medium text-charcoal">{prod.name}</p>
                    <p className="text-xs text-muted">{prod.sku}</p>
                  </td>
                  <td className="p-4 text-stone">{prod.category?.name || '—'}</td>
                  <td className="p-4 text-charcoal">{formatINR(prod.price, prod.currency)}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`px-2 py-0.5 text-[11px] uppercase tracking-wider border ${
                          prod.active
                            ? 'border-sage/40 bg-sage/10 text-charcoal'
                            : 'border-hairline bg-linen text-muted'
                        }`}
                      >
                        {prod.active ? 'Active' : 'Inactive'}
                      </span>
                      {prod.featured && (
                        <span className="px-2 py-0.5 text-[11px] uppercase tracking-wider border border-brass/50 bg-brass/15 text-charcoal">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openEdit(prod)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-hairline text-xs hover:border-charcoal"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(prod._id, prod.name)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-red-200 text-xs text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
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
