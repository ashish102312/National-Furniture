import { useEffect, useState } from 'react';
import { Bell, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

export default function AdminNotifications() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: '',
    category: 'announcements',
    title: '',
    body: '',
    link: '/furniture',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const loadCampaigns = async () => {
    setLoading(true);
    try {
      const res = await api.adminGetCampaigns();
      setCampaigns(res?.data?.campaigns || []);
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to load campaigns.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    try {
      const res = await api.adminCreateCampaign({
        ...form,
        name: form.name.trim() || form.title.trim(),
      });
      setStatus({ type: 'success', message: res.message || 'Announcement published to all studio bells.' });
      setForm({ name: '', category: 'announcements', title: '', body: '', link: '/furniture' });
      loadCampaigns();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to publish announcement.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-teak">Notifications &amp; Announcements</p>
        <h1 className="font-display text-3xl text-charcoal mt-1">Studio Broadcasts</h1>
        <p className="text-sm text-mute mt-1">
          Publish in-app announcements to the Studio Updates bell across the storefront.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl bg-paper border border-line p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Bell className="w-4 h-4 text-teak" />
          <span>Compose New Announcement</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Campaign Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. Monsoon Teak Showcase"
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            >
              <option value="announcements">Atelier Announcements</option>
              <option value="marketing">Seasonal Privileges</option>
              <option value="order_updates">Order &amp; Studio Updates</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Notification Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. New Deccan Teak Collection"
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-mute mb-1">Target Link</label>
            <input
              type="text"
              value={form.link}
              onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
              placeholder="/furniture"
              className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-mute mb-1">Message Body *</label>
          <textarea
            required
            rows={3}
            value={form.body}
            onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
            placeholder="Short summary shown in the notification bell..."
            className="w-full rounded-lg bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
          />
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
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark disabled:opacity-60"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{submitting ? 'Publishing...' : 'Publish Announcement'}</span>
        </button>
      </form>

      <div className="rounded-2xl bg-paper border border-line overflow-hidden">
        <div className="px-6 py-4 bg-ivory border-b border-line flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink">Published Campaigns</h2>
          <span className="text-xs text-mute">{campaigns.length} total</span>
        </div>
        {loading ? (
          <div className="p-6 text-sm text-mute">Loading campaigns...</div>
        ) : campaigns.length === 0 ? (
          <div className="p-6 text-sm text-mute">No campaigns published yet.</div>
        ) : (
          <div className="divide-y divide-line">
            {campaigns.map((c) => (
              <div key={c._id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm text-ink">{c.title}</p>
                  <p className="text-xs text-mute mt-0.5">{c.body}</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-mute shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-ivory border border-line capitalize">
                    {c.category}
                  </span>
                  <span>{c.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
