import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Armchair, FolderTree, MessageSquare, Mail, IndianRupee, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { formatDate, formatINR } from '../../utils/formatters';
import { AdminKpiGridSkeleton, AdminTableRowsSkeleton } from '../../components/skeletons/AdminSkeletons';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem('nfi_orders_history') || '[]'));
    } catch {}
    Promise.all([api.adminOverview(), api.adminGetEnquiries()])
      .then(([overviewRes, enqRes]) => {
        setStats(overviewRes.data);
        setRecentEnquiries((enqRes.data || []).slice(0, 5));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalRevenue = orders
    .filter((o) => o.paymentStatus !== 'refunded')
    .reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  const cards = [
    {
      label: 'Total Revenue',
      value: formatINR(totalRevenue),
      icon: IndianRupee,
      to: '/admin/orders',
    },
    {
      label: 'Active Products',
      value: stats ? `${stats.activeProducts} / ${stats.totalProducts}` : '—',
      icon: Armchair,
      to: '/admin/products',
    },
    {
      label: 'Room Categories',
      value: stats?.totalCategories ?? '—',
      icon: FolderTree,
      to: '/admin/categories',
    },
    {
      label: 'New Enquiries',
      value: stats ? `${stats.newEnquiries} new (${stats.totalEnquiries} total)` : '—',
      icon: MessageSquare,
      to: '/admin/enquiries',
    },
    {
      label: 'Active Subscribers',
      value: stats?.activeSubscribers ?? '—',
      icon: Mail,
      to: '/admin/newsletter',
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-hairline">
        <div>
          <p className="eyebrow text-teak">Atelier Operations</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">Dashboard Overview</h2>
        </div>
        {stats && (
          <span className="px-3 py-1 bg-linen border border-hairline text-xs uppercase tracking-[0.12em] text-stone">
            Storage: {stats.storageMode}
          </span>
        )}
      </div>

      {loading ? (
        <AdminKpiGridSkeleton count={5} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                to={card.to}
                className="p-5 bg-alabaster border border-hairline hover:border-charcoal transition-colors space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-stone">{card.label}</span>
                  <Icon className="w-4 h-4 text-teak" aria-hidden="true" />
                </div>
                <p className="font-editorial text-3xl text-charcoal">{card.value}</p>
              </Link>
            );
          })}
        </div>
      )}

      <div className="bg-alabaster border border-hairline p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-editorial text-2xl text-charcoal">Recent Consultation Enquiries</h3>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-teak hover:text-charcoal"
          >
            <span>Manage All</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-hairline text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="py-2.5 pr-4">Patron</th>
                  <th className="py-2.5 pr-4">Interest</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                <AdminTableRowsSkeleton rows={4} cols={4} label="Loading recent enquiries" />
              </tbody>
            </table>
          </div>
        ) : recentEnquiries.length === 0 ? (
          <p className="text-sm text-stone py-4">No consultation enquiries submitted yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-hairline text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="py-2.5 pr-4">Patron</th>
                  <th className="py-2.5 pr-4">Interest</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {recentEnquiries.map((enq) => (
                  <tr key={enq._id}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-charcoal">{enq.fullName}</p>
                      <p className="text-xs text-muted">{enq.phone}</p>
                    </td>
                    <td className="py-3 pr-4 text-stone">{enq.interest}</td>
                    <td className="py-3 pr-4">
                      <span className="px-2 py-0.5 bg-linen border border-hairline text-xs uppercase tracking-wider">
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-3 text-xs text-muted">{formatDate(enq.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
