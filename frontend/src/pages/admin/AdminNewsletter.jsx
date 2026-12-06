import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { formatDate } from '../../utils/formatters';
import { AdminTableRowsSkeleton } from '../../components/skeletons/AdminSkeletons';

export default function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSubscribers = async () => {
    setLoading(true);
    try {
      const res = await api.adminGetSubscribers();
      setSubscribers(res.data || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubscribers();
  }, []);

  const toggleStatus = async (sub) => {
    const nextStatus = sub.status === 'active' ? 'unsubscribed' : 'active';
    try {
      await api.adminUpdateSubscriber(sub._id, { status: nextStatus });
      setSubscribers((prev) =>
        prev.map((item) => (item._id === sub._id ? { ...item, status: nextStatus } : item))
      );
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="pb-5 border-b border-hairline">
        <p className="eyebrow text-teak">Patron Circle</p>
        <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
          Newsletter Subscribers
        </h2>
      </div>

      <div className="bg-alabaster border border-hairline overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hairline bg-linen/50 text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="p-4">Email</th>
              <th className="p-4">Consent</th>
              <th className="p-4">Status</th>
              <th className="p-4">Joined</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {loading ? (
              <AdminTableRowsSkeleton rows={5} cols={5} label="Loading newsletter subscribers" />
            ) : subscribers.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-stone">
                  No newsletter subscribers yet.
                </td>
              </tr>
            ) : (
              subscribers.map((sub) => (
                <tr key={sub._id}>
                  <td className="p-4 font-medium text-charcoal">{sub.email}</td>
                  <td className="p-4 text-xs text-stone">
                    {sub.consent ? 'Confirmed' : 'Not confirmed'}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 text-xs uppercase border ${
                        sub.status === 'active'
                          ? 'border-sage/40 bg-sage/10 text-charcoal'
                          : 'border-hairline bg-linen text-muted'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-muted">{formatDate(sub.createdAt)}</td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => toggleStatus(sub)}
                      className="px-3 py-1.5 border border-hairline text-xs hover:border-charcoal"
                    >
                      {sub.status === 'active' ? 'Unsubscribe' : 'Reactivate'}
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
