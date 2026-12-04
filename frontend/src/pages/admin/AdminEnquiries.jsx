import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { formatDate } from '../../utils/formatters';

const STATUS_OPTIONS = ['new', 'contacted', 'qualified', 'closed'];

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const res = await api.adminGetEnquiries(filter);
      setEnquiries(res.data || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.adminUpdateEnquiry(id, { status });
      setEnquiries((prev) => prev.map((e) => (e._id === id ? { ...e, status } : e)));
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-hairline">
        <div>
          <p className="eyebrow text-teak">Patron Leads</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
            Consultation Enquiries
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('')}
            className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.12em] border ${
              filter === '' ? 'bg-charcoal text-ivory border-charcoal' : 'bg-alabaster border-hairline'
            }`}
          >
            All
          </button>
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.12em] border ${
                filter === st
                  ? 'bg-charcoal text-ivory border-charcoal'
                  : 'bg-alabaster border-hairline'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-alabaster border border-hairline overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hairline bg-linen/50 text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="p-4">Patron</th>
              <th className="p-4">Interest &amp; Project</th>
              <th className="p-4">Budget &amp; Timeline</th>
              <th className="p-4">Studio / Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {loading ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-stone">
                  Loading enquiries...
                </td>
              </tr>
            ) : enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-stone">
                  No enquiries found for this filter.
                </td>
              </tr>
            ) : (
              enquiries.map((enq) => (
                <tr key={enq._id} className="align-top">
                  <td className="p-4">
                    <p className="font-medium text-charcoal">{enq.fullName}</p>
                    <p className="text-xs text-stone">{enq.phone}</p>
                    {enq.email && <p className="text-xs text-muted">{enq.email}</p>}
                    <p className="text-[11px] text-muted mt-1">{formatDate(enq.createdAt)}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-charcoal font-medium">{enq.interest}</p>
                    {enq.projectType && <p className="text-xs text-stone">{enq.projectType}</p>}
                    {enq.message && (
                      <p className="text-xs text-muted mt-1 max-w-xs">{enq.message}</p>
                    )}
                  </td>
                  <td className="p-4 text-xs text-stone">
                    <p>{enq.budget || '—'}</p>
                    <p className="text-muted mt-0.5">{enq.timeline || '—'}</p>
                  </td>
                  <td className="p-4 text-xs text-stone">
                    <p>{enq.preferredStudio || 'Any Studio'}</p>
                    <p className="text-muted mt-0.5">{enq.preferredDate || '—'}</p>
                  </td>
                  <td className="p-4">
                    <select
                      aria-label={`Update status for ${enq.fullName}`}
                      value={enq.status}
                      onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                      className="bg-ivory border border-hairline px-2.5 py-1.5 text-xs uppercase tracking-wider"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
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
