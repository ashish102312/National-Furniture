import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Calendar } from 'lucide-react';
import MobileMenu from './MobileMenu';

const NAV_ITEMS = [
  { label: 'Furniture', to: '/furniture' },
  { label: 'Design Services', to: '/design-services' },
  { label: 'Collections', to: '/collections' },
  { label: 'Journal', to: '/journal' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur border-b border-line">
        <div className="wrap h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="National Furniture & Interiors Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.jpg`}
              alt="National Furniture & Interiors logo"
              className="w-11 h-11 rounded-xl object-cover border border-brass/40 shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <span className="block font-display text-xl sm:text-2xl text-ink group-hover:text-teak transition-colors">
                National Furniture
              </span>
              <span className="block text-[11px] text-mute tracking-wide">
                &amp; Interiors · You dream it, we shape it
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-1 text-sm transition-colors hover:text-teak ${
                    isActive ? 'border-b border-teak text-teak font-medium' : 'text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/design-services#consultation"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-ink text-paper text-sm font-medium hover:bg-teak transition-colors shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Consultation</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-line bg-paper text-ink hover:border-ink transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} items={NAV_ITEMS} />
    </>
  );
}
