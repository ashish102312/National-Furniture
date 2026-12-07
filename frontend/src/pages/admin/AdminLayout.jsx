import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Armchair,
  FolderTree,
  MessageSquare,
  Mail,
  Bell,
  Settings,
  Ticket,
  IndianRupee,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AdminSessionSkeleton } from '../../components/skeletons/AdminSkeletons';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Revenue & Orders', to: '/admin/orders', icon: IndianRupee },
  { label: 'Products', to: '/admin/products', icon: Armchair },
  { label: 'Categories', to: '/admin/categories', icon: FolderTree },
  { label: 'Enquiries', to: '/admin/enquiries', icon: MessageSquare },
  { label: 'Newsletter', to: '/admin/newsletter', icon: Mail },
  { label: 'Notifications', to: '/admin/notifications', icon: Bell },
  { label: 'Coupons', to: '/admin/coupons', icon: Ticket },
  { label: 'Security', to: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, loading, logout } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <AdminSessionSkeleton />;
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-ivory flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-charcoal text-ivory flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/10">
            <p className="eyebrow text-brass mb-1">NFI Atelier</p>
            <h1 className="font-editorial text-2xl text-ivory">Admin Studio</h1>
            <p className="text-xs text-ivory/60 mt-1 truncate">{admin.email}</p>
          </div>

          <nav className="p-4 flex lg:flex-col gap-1 overflow-x-auto" aria-label="Admin Navigation">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-brass text-charcoal font-semibold'
                        : 'text-ivory/80 hover:bg-white/5 hover:text-ivory'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 flex lg:flex-col gap-2">
          <Link
            to="/"
            className="flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2 text-xs text-ivory/75 hover:text-ivory border border-white/15"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Storefront</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center lg:justify-start gap-2 px-3.5 py-2 text-xs text-ivory/75 hover:text-ivory border border-white/15"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
