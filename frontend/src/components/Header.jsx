import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  Calendar,
  ShoppingBag,
  Heart,
  ChevronDown,
  Armchair,
  LampFloor,
  Utensils,
  BedDouble,
  Briefcase,
  Trees,
  Home as HomeIcon,
  Compass,
  Ruler,
  UtensilsCrossed,
  Building2,
  Store,
  Calculator,
  Sparkles,
} from 'lucide-react';
import MobileMenu from './MobileMenu';
import { useCart } from '../context/CartContext';

const NAV_ITEMS = [
  { label: 'Furniture', to: '/furniture', dropdownKey: 'furniture' },
  { label: 'Design Services', to: '/design-services', dropdownKey: 'services' },
  { label: 'Collections', to: '/collections', dropdownKey: 'collections' },
  { label: 'Journal', to: '/journal' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact Us', to: '/contact' },
];

const DROPDOWNS = {
  furniture: {
    sections: [
      {
        heading: 'EXPLORE BY ROOM',
        items: [
          { label: 'Sofas & Seating', to: '/furniture?category=sofas-seating', icon: Armchair },
          { label: 'Living & Storage', to: '/furniture?category=living-storage', icon: LampFloor },
          { label: 'Dining & Tables', to: '/furniture?category=dining-tables', icon: Utensils },
          { label: 'Beds & Bedroom', to: '/furniture?category=beds-bedroom', icon: BedDouble },
          { label: 'Study & Office', to: '/furniture?category=study-office', icon: Briefcase },
          { label: 'Outdoor Living', to: '/furniture?category=outdoor-living', icon: Trees },
        ],
      },
    ],
    footerLeft: { label: 'Custom Sizing', to: '/contact#enquiry', icon: Ruler },
    footerRight: { label: 'Explore All →', to: '/furniture' },
  },
  services: {
    sections: [
      {
        heading: 'RESIDENTIAL ARCHITECTURE',
        items: [
          { label: 'Turnkey Home Interiors', to: '/design-services#turnkey-homes', icon: HomeIcon },
          { label: 'Space Planning & 3D VR', to: '/design-services#space-planning', icon: Compass },
          { label: 'Bespoke Teak Furniture', to: '/design-services#bespoke-teak', icon: Ruler },
        ],
      },
      {
        heading: 'COMMERCIAL & HOSPITALITY',
        items: [
          { label: 'Restaurants & Cafés', to: '/design-services#restaurants-cafes', icon: UtensilsCrossed },
          { label: 'Hotels & Hospitality', to: '/design-services#hotels-hospitality', icon: Building2 },
          { label: 'Offices & Workspaces', to: '/design-services#offices-workspaces', icon: Briefcase },
          { label: 'Retail Shops & Showrooms', to: '/design-services#retail-showrooms', icon: Store },
        ],
      },
    ],
    footerLeft: { label: 'Cost Estimator', to: '/design-services#cost-estimator', icon: Calculator },
    footerRight: { label: 'Explore All →', to: '/design-services' },
  },
  collections: {
    sections: [
      {
        heading: 'CURATED LOOKBOOKS',
        items: [
          { label: 'The Malabar Heritage Edit', to: '/collections', icon: Sparkles },
          { label: 'Bengaluru Courtyard Living', to: '/collections', icon: Trees },
          { label: 'Deccan Atelier Editions', to: '/collections', icon: Armchair },
        ],
      },
    ],
    footerLeft: { label: 'Book Studio Visit', to: '/contact', icon: Calendar },
    footerRight: { label: 'Explore All →', to: '/collections' },
  },
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const { totalCount, wishlist } = useCart();
  const navRef = useRef(null);
  const { pathname, search } = useLocation();

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname, search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory/40 backdrop-blur-md border-b border-line/60">
        <div className="w-full pl-3 pr-4 sm:pl-5 sm:pr-6 h-16 flex items-center justify-between gap-4">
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
              <span className="block font-display text-xl sm:text-2xl text-white group-hover:text-brass transition-colors">
                National Furniture
              </span>
              <span className="block text-[11px] text-white/85 tracking-wide">
                &amp; Interiors · You dream it, we shape it
              </span>
            </div>
          </Link>

          <nav
            ref={navRef}
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdownKey);
              const isOpen = openMenu === item.dropdownKey;
              const menuData = hasDropdown ? DROPDOWNS[item.dropdownKey] : null;

              if (!hasDropdown) {
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-block py-1 text-base font-medium transition-all duration-200 origin-center hover:text-teak hover:scale-110 ${
                        isActive ? 'border-b border-teak text-teak' : 'text-ink'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.dropdownKey)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMenu(isOpen ? null : item.dropdownKey)}
                    className={`inline-flex items-center gap-1 py-1 text-base font-medium transition-all duration-200 origin-center hover:text-teak hover:scale-110 ${
                      isOpen ? 'border-b border-teak text-teak' : 'text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-teak' : 'text-mute'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && menuData && (
                    <div className="absolute left-0 top-full pt-3 w-72 z-50">
                      <div className="rounded-2xl bg-paper border border-line shadow-[0_18px_40px_-12px_rgba(38,35,31,0.18)] overflow-hidden">
                      <div className="p-5 space-y-5 divide-y divide-line">
                        {menuData.sections.map((section, idx) => (
                          <div key={section.heading} className={idx > 0 ? 'pt-4' : ''}>
                            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-mute mb-3">
                              {section.heading}
                            </p>
                            <ul className="space-y-1">
                              {section.items.map((sub) => {
                                const Icon = sub.icon;
                                return (
                                  <li key={sub.label}>
                                    <Link
                                      to={sub.to}
                                      onClick={() => setOpenMenu(null)}
                                      className="flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm text-ink hover:bg-ivory hover:text-teak transition-colors"
                                    >
                                      <Icon className="w-4 h-4 text-mute shrink-0" aria-hidden="true" />
                                      <span>{sub.label}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="px-5 py-3.5 bg-ivory/80 border-t border-line flex items-center justify-between text-xs">
                        <Link
                          to={menuData.footerLeft.to}
                          onClick={() => setOpenMenu(null)}
                          className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-teak transition-colors"
                        >
                          <menuData.footerLeft.icon className="w-3.5 h-3.5 text-mute" aria-hidden="true" />
                          <span>{menuData.footerLeft.label}</span>
                        </Link>
                        <Link
                          to={menuData.footerRight.to}
                          onClick={() => setOpenMenu(null)}
                          className="font-medium text-teak hover:text-ink transition-colors"
                        >
                          {menuData.footerRight.label}
                        </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/wishlist"
              aria-label={`Saved wishlist (${wishlist.length} items)`}
              className="relative p-2.5 border border-line bg-paper text-ink hover:border-ink transition-colors"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-teak text-paper text-[10px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping bag (${totalCount} items)`}
              className="relative p-2.5 border border-line bg-paper text-ink hover:border-ink transition-colors"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-teak text-paper text-[10px] font-semibold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </Link>

            <Link
              to="/design-services#consultation"
              className="hidden sm:inline-flex items-center gap-2 rounded-none px-5 py-2.5 bg-ink text-paper text-sm font-medium hover:bg-teak transition-colors shadow-sm"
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
