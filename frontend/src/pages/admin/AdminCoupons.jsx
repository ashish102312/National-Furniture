import { useEffect, useState } from 'react';
import { Ticket, Plus, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    code: '',
    discountType: 'percent',
    value: '10',
    maxDiscount: '10000',
    minOrder: '0',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const loadCoupons = async () => {
    setLoading(true);
    try {
      const res = await api.adminGetCoupons();
      setCoupons(res?.data?.coupons || []);
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to load coupons.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });
    try {
      const res = await api.adminCreateCoupon({
        code: form.code.trim().toUpperCase(),
        discountType: form.discountType,
        value: Number(form.value),
        maxDiscount: Number(form.maxDiscount) || 0,
        minOrder: Number(form.minOrder) || 0,
      });
      setStatus({ type: 'success', message: res.message || 'Coupon created.' });
      setForm({ code: '', discountType: 'percent', value: '10', maxDiscount: '10000', minOrder: '0' });
      loadCoupons();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not create coupon.' });
    }
  };

  const handleToggle = async (c) => {
    try {
      await api.adminToggleCoupon(c._id, !c.active);
      setCoupons((prev) => prev.map((x) => (x._id === c._id ? { ...x, active: !c.active } : x)));
    } catch {}
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="pb-5 border-b border-hairline">
        <p className="eyebrow text-teak">Promotions</p>
        <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
          Promo &amp; Coupon Codes
        </h2>
      </div>

      <form onSubmit={handleCreate} className="rounded-2xl bg-paper border border-line p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Ticket className="w-4 h-4 text-teak" />
          <span>Create New Coupon</span>
        </div>
        <div className="grid sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Code *</label>
            <input
              type="text"
              required
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
              placeholder="FESTIVE15"
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Type</label>
            <select
              value={form.discountType}
              onChange={(e) => setForm((f) => ({ ...f, discountType: e.target.value }))}
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            >
              <option value="percent">Percent (%)</option>
              <option value="flat">Flat (₹)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Value *</label>
            <input
              type="number"
              min="1"
              required
              value={form.value}
              onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Max Cap (₹)</label>
            <input
              type="number"
              min="0"
              value={form.maxDiscount}
              onChange={(e) => setForm((f) => ({ ...f, maxDiscount: e.target.value }))}
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
        </div>

        {status.type === 'success' && (
          <p className="text-xs text-sage flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{status.message}</span>
          </p>
        )}
        {status.type === 'error' && (
          <p className="text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{status.message}</span>
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Create Coupon</span>
        </button>
      </form>

      <div className="rounded-2xl bg-paper border border-line overflow-hidden">
        <div className="px-6 py-4 bg-ivory border-b border-line text-sm font-semibold text-ink">
          Active &amp; Past Coupons
        </div>
        {loading ? (
          <div className="p-6 text-sm text-mute">Loading coupons...</div>
        ) : coupons.length === 0 ? (
          <div className="p-6 text-sm text-mute">No custom coupons yet (EXTRA10K is active by default).</div>
        ) : (
          <div className="divide-y divide-line">
            {coupons.map((c) => (
              <div key={c._id} className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-sm text-ink">{c.code}</p>
                  <p className="text-xs text-mute">
                    {c.discountType === 'flat' ? `₹${c.value} off` : `${c.value}% off (max ₹${c.maxDiscount})`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle(c)}
                  className={`px-3 py-1 rounded-full text-xs border ${
                    c.active ? 'bg-ivory border-sage text-sage' : 'bg-ivory border-line text-mute'
                  }`}
                >
                  {c.active ? 'Active' : 'Paused'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
