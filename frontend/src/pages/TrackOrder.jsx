import { useState } from 'react';
import { PackageSearch, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { formatDate, formatINR } from '../utils/formatters';

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim() || !contact.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await api.trackOrder(orderId.trim(), contact.trim());
      setResult(res.data);
    } catch (err) {
      setError(err.message || 'Could not find order with those details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-ivory py-14 lg:py-20 min-h-[70vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-8">
        <header className="space-y-2 pb-6 border-b border-hairline">
          <p className="eyebrow text-teak">Patron Concierge</p>
          <h1 className="font-display text-4xl text-charcoal">Track Your Order</h1>
          <p className="text-sm text-mute">
            Enter your Order ID and the phone number or email used at checkout.
          </p>
        </header>

        <form onSubmit={handleTrack} className="bg-paper border border-line p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                Order ID *
              </label>
              <input
                type="text"
                required
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. NFI-123456"
                className="w-full bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                Phone or Email *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone or email"
                className="w-full bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark disabled:opacity-60"
          >
            <PackageSearch className="w-4 h-4" />
            <span>{loading ? 'Checking...' : 'Track Order'}</span>
          </button>
        </form>

        {result && (
          <div className="bg-paper border border-line p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-mute">Order ID</p>
                <p className="font-semibold text-ink">{result.orderId}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory border border-line text-xs uppercase tracking-wider text-charcoal">
                {result.paymentStatus === 'paid' || result.paymentStatus === 'delivered' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                ) : (
                  <Clock className="w-3.5 h-3.5 text-teak" />
                )}
                <span>{result.paymentStatus}</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-mute">Placed on {formatDate(result.createdAt)}</span>
              <span className="font-semibold text-ink">{formatINR(result.total)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
