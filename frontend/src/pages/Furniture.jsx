import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  Grid3x3,
  List,
  ArrowUpRight,
} from 'lucide-react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import EditorialImage from '../components/EditorialImage';
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton';
import { SkeletonBlock, SkeletonRegion } from '../components/skeletons/SkeletonBlock';
import { formatINR, formatStockStatus } from '../utils/formatters';

const PRICE_RANGES = [
  { key: 'under-25k', label: 'Under ₹25,000' },
  { key: '25k-50k', label: '₹25,000 – ₹50,000' },
  { key: '50k-100k', label: '₹50,000 – ₹1,00,000' },
  { key: 'above-100k', label: 'Above ₹1,00,000' },
];

const MATERIALS = [
  'Solid Teak Wood',
  'White Oak Wood',
  'Rosewood',
  'Royal Velvet',
  'Carrara Marble',
  'Italian Leather',
  'Belgian Linen',
];

const CRAFTSMANSHIP_OPTIONS = [
  { key: 'in-stock', label: 'Ready to Ship' },
  { key: 'made-to-order', label: 'Made to Order' },
];

export default function Furniture() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [productsData, setProductsData] = useState({
    items: [],
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState('');

  const activeCategory = searchParams.get('category') || '';
  const activeCollection = searchParams.get('collection') || '';
  const activeSort = searchParams.get('sort') || 'sortOrder';
  const activePage = Number(searchParams.get('page')) || 1;
  const activeSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(activeSearch);
  const [priceRange, setPriceRange] = useState('');
  const [material, setMaterial] = useState('');
  const [craftsmanship, setCraftsmanship] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [viewMode, setViewMode] = useState('grid-3');
  const filterBarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setSearchInput(activeSearch);
  }, [activeSearch]);

  useEffect(() => {
    setLoadingCategories(true);
    api
      .getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {})
      .finally(() => setLoadingCategories(false));
  }, []);

  useEffect(() => {
    let mounted = true;
    async function fetchCatalog() {
      setLoading(true);
      setError('');
      try {
        const res = await api.getProducts({
          category: activeCategory,
          collection: activeCollection,
          search: activeSearch,
          sort: activeSort,
          page: activePage,
          limit: 9,
        });
        if (!mounted) return;
        setProductsData(res.data);
      } catch (err) {
        if (!mounted) return;
        setError(err.message || 'Unable to load furniture catalogue.');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchCatalog();
    return () => {
      mounted = false;
    };
  }, [activeCategory, activeCollection, activeSearch, activeSort, activePage]);

  const updateFilter = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === '' || v === null || v === undefined) {
        next.delete(k);
      } else {
        next.set(k, String(v));
      }
    });
    if (!('page' in updates)) {
      next.set('page', '1');
    }
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilter({ search: searchInput.trim() });
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setPriceRange('');
    setMaterial('');
    setCraftsmanship('');
    setInStockOnly(false);
    setOpenDropdown(null);
    setSearchParams({});
  };

  const filteredItems = useMemo(() => {
    return (productsData.items || []).filter((item) => {
      const price = Number(item.price) || 0;
      if (priceRange === 'under-25k' && price >= 25000) return false;
      if (priceRange === '25k-50k' && (price < 25000 || price > 50000)) return false;
      if (priceRange === '50k-100k' && (price < 50000 || price > 100000)) return false;
      if (priceRange === 'above-100k' && price <= 100000) return false;

      if (material) {
        const hay = `${(item.materials || []).join(' ')} ${item.shortDescription || ''} ${item.description || ''}`.toLowerCase();
        const key = material.toLowerCase().replace(' wood', '');
        if (!hay.includes(key)) return false;
      }

      if (craftsmanship && item.stockStatus !== craftsmanship) return false;
      if (inStockOnly && item.stockStatus !== 'in-stock') return false;

      return true;
    });
  }, [productsData.items, priceRange, material, craftsmanship, inStockOnly]);

  return (
    <div className="bg-ivory min-h-[70vh]">
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-hairline bg-gradient-to-br from-ink via-espresso to-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,161,92,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <p className="eyebrow text-brass mb-2">Atelier Catalogue (Illustrative Demo Collection)</p>
          <h1 className="font-editorial heading-section font-normal text-paper">
            Bespoke Furniture &amp; Architectural Suites
          </h1>
          <p className="mt-3 text-sm sm:text-base text-paper/80 max-w-2xl leading-relaxed">
            Explore handcrafted solid-teak seating, dining monoliths, cane credenzas, and study
            editions. Every silhouette can be commissioned in custom dimensions and finishes.
          </p>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-hairline bg-alabaster">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-4 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search */}
            <form onSubmit={handleSearchSubmit} className="flex flex-1 max-w-md gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search teak, linen, SKU, dining..."
                  aria-label="Search furniture catalogue"
                  className="w-full pl-10 pr-4 py-2.5 rounded-none bg-ivory border border-hairline text-sm text-charcoal placeholder:text-muted focus:outline-none focus:border-teak hover:border-hairline-strong transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-none bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] font-medium hover:bg-teak-dark hover:-translate-y-0.5 hover:shadow-sm transition-all"
              >
                Search
              </button>
            </form>

            {/* Sort & Count */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-stone">
                Showing <strong className="text-charcoal">{filteredItems.length}</strong> of{' '}
                <strong className="text-charcoal">{productsData.total}</strong> pieces
              </span>

              <div className="inline-flex items-center border border-hairline bg-ivory">
                <button
                  type="button"
                  onClick={() => setViewMode('grid-3')}
                  aria-label="3 column grid view"
                  className={`p-2 transition-colors ${viewMode === 'grid-3' ? 'bg-charcoal text-ivory' : 'text-stone hover:text-charcoal'}`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid-5')}
                  aria-label="5 column grid view"
                  className={`p-2 border-x border-hairline transition-colors ${viewMode === 'grid-5' ? 'bg-charcoal text-ivory' : 'text-stone hover:text-charcoal'}`}
                >
                  <Grid3x3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-charcoal text-ivory' : 'text-stone hover:text-charcoal'}`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-teak" aria-hidden="true" />
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="catalog-sort"
                  value={activeSort}
                  onChange={(e) => updateFilter({ sort: e.target.value })}
                  className="rounded-none bg-ivory border border-hairline px-4 py-2 text-xs uppercase tracking-[0.12em] text-charcoal focus:outline-none focus:border-teak hover:border-teak transition-colors cursor-pointer"
                >
                  <option value="sortOrder">Curated Order</option>
                  <option value="newest">Newest Editions</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="name">Alphabetical</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => updateFilter({ category: '' })}
              className={`px-4 py-1.5 rounded-none text-xs uppercase tracking-[0.12em] border transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                !activeCategory
                  ? 'bg-charcoal text-ivory border-charcoal'
                  : 'bg-ivory text-stone border-hairline hover:border-charcoal'
              }`}
            >
              All Rooms
            </button>

            {loadingCategories
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <SkeletonBlock key={idx} className="h-8 w-28 border border-hairline" />
                ))
              : categories.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <button
                  key={cat._id}
                  type="button"
                  onClick={() => updateFilter({ category: isSelected ? '' : cat.slug })}
                  className={`px-4 py-1.5 rounded-none text-xs uppercase tracking-[0.12em] border transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                    isSelected
                      ? 'bg-charcoal text-ivory border-charcoal'
                      : 'bg-ivory text-stone border-hairline hover:border-charcoal'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}

            {(activeCategory || activeCollection || activeSearch || priceRange || material || craftsmanship || inStockOnly) && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-teak hover:text-charcoal"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          {/* Price, Material, Craftsmanship & In Stock Row */}
          <div ref={filterBarRef} className="flex flex-wrap items-center gap-2.5 pt-1">
            {/* Price Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-none border text-xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                  priceRange
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-ivory text-charcoal border-hairline hover:border-charcoal'
                }`}
              >
                <span>{PRICE_RANGES.find((r) => r.key === priceRange)?.label || 'Price'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === 'price' && (
                <div className="absolute left-0 top-full mt-1.5 w-52 bg-paper border border-hairline shadow-lg z-40 py-2">
                  <p className="px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Price Range
                  </p>
                  {PRICE_RANGES.map((r) => (
                    <button
                      key={r.key}
                      type="button"
                      onClick={() => {
                        setPriceRange(priceRange === r.key ? '' : r.key);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs transition-colors ${
                        priceRange === r.key ? 'bg-linen font-medium text-teak' : 'text-charcoal hover:bg-ivory'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Material Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'material' ? null : 'material')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-none border text-xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                  material
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-ivory text-charcoal border-hairline hover:border-charcoal'
                }`}
              >
                <span>{material || 'Material'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === 'material' && (
                <div className="absolute left-0 top-full mt-1.5 w-52 bg-paper border border-hairline shadow-lg z-40 py-2">
                  <p className="px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Materials
                  </p>
                  {MATERIALS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setMaterial(material === m ? '' : m);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs transition-colors ${
                        material === m ? 'bg-linen font-medium text-teak' : 'text-charcoal hover:bg-ivory'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Craftsmanship Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'craftsmanship' ? null : 'craftsmanship')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-none border text-xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                  craftsmanship
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-ivory text-charcoal border-hairline hover:border-charcoal'
                }`}
              >
                <span>{CRAFTSMANSHIP_OPTIONS.find((c) => c.key === craftsmanship)?.label || 'Craftsmanship'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === 'craftsmanship' && (
                <div className="absolute left-0 top-full mt-1.5 w-48 bg-paper border border-hairline shadow-lg z-40 py-2">
                  <p className="px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Type
                  </p>
                  {CRAFTSMANSHIP_OPTIONS.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => {
                        setCraftsmanship(craftsmanship === c.key ? '' : c.key);
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs transition-colors ${
                        craftsmanship === c.key ? 'bg-linen font-medium text-teak' : 'text-charcoal hover:bg-ivory'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* In Stock Toggle */}
            <button
              type="button"
              onClick={() => setInStockOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-none border text-xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                inStockOnly
                  ? 'bg-charcoal text-ivory border-charcoal'
                  : 'bg-ivory text-charcoal border-hairline hover:border-charcoal'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${inStockOnly ? 'bg-ivory' : 'bg-sage'}`} />
              <span>In Stock</span>
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {error && (
          <div className="p-6 border border-red-700/30 bg-red-50 text-red-900 text-sm mb-8">
            {error}
          </div>
        )}

        {loading ? (
          viewMode === 'list' ? (
            <SkeletonRegion label="Loading furniture catalogue" className="space-y-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} variant="list" />
              ))}
            </SkeletonRegion>
          ) : (
            <SkeletonRegion
              label="Loading furniture catalogue"
              className={
                viewMode === 'grid-5'
                  ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              }
            >
              {Array.from({ length: viewMode === 'grid-5' ? 10 : 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </SkeletonRegion>
          )
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-alabaster border border-hairline p-8 space-y-4">
            <h2 className="font-editorial text-3xl text-charcoal">
              No pieces matched your current selection
            </h2>
            <p className="text-sm text-stone max-w-md mx-auto">
              Try clearing active filters or submit a custom dimension request through our design
              advisory team.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="px-6 py-3 rounded-none bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] hover:bg-teak-dark hover:-translate-y-0.5 transition-all"
            >
              Reset Catalogue Filters
            </button>
          </div>
        ) : (
          <>
            {viewMode === 'list' ? (
              <div className="space-y-4">
                {filteredItems.map((product) => {
                  const primaryImage =
                    product.images?.find((img) => img.isPrimary) || product.images?.[0] || {};
                  return (
                    <article
                      key={product._id}
                      className="group bg-alabaster border border-hairline hover:border-teak/50 hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row overflow-hidden"
                    >
                      <Link
                        to={`/furniture/${encodeURIComponent(product.slug)}`}
                        className="sm:w-72 h-56 sm:h-auto shrink-0 overflow-hidden bg-linen relative"
                      >
                        <EditorialImage
                          src={primaryImage.url}
                          alt={primaryImage.alt || product.name}
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-teak font-medium">
                            <div className="flex items-center gap-3">
                              <span>{product.category?.name || 'Bespoke Edition'}</span>
                              <span className="text-muted">· {formatStockStatus(product.stockStatus)}</span>
                            </div>
                            {product.sku && <span className="text-muted tabular-price">{product.sku}</span>}
                          </div>

                          <h3 className="font-editorial text-2xl font-medium text-charcoal leading-snug">
                            <Link
                              to={`/furniture/${encodeURIComponent(product.slug)}`}
                              className="hover:text-teak transition-colors"
                            >
                              {product.name}
                            </Link>
                          </h3>

                          {(product.description || product.shortDescription) && (
                            <p className="text-xs text-stone/90 leading-relaxed line-clamp-2">
                              {product.description || product.shortDescription}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {(product.materials || []).map((mat) => (
                              <span
                                key={mat}
                                className="px-2.5 py-1 bg-ivory border border-hairline text-[11px] text-charcoal"
                              >
                                {mat}
                              </span>
                            ))}
                            {product.dimensions && (
                              <span className="text-[11px] text-muted">
                                · {product.dimensions}
                              </span>
                            )}
                          </div>

                          {product.finishOptions?.length > 0 && (
                            <p className="text-[11px] text-stone">
                              <span className="font-medium text-charcoal">Finishes:</span>{' '}
                              {product.finishOptions.join(', ')}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-hairline">
                          <div className="flex items-baseline gap-2.5 tabular-price">
                            <span className="text-lg font-semibold text-charcoal">
                              {formatINR(product.price, product.currency)}
                            </span>
                            {product.compareAtPrice && product.compareAtPrice > product.price && (
                              <span className="text-xs text-muted line-through">
                                {formatINR(product.compareAtPrice, product.currency)}
                              </span>
                            )}
                          </div>
                          <Link
                            to={`/furniture/${encodeURIComponent(product.slug)}`}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-charcoal text-ivory text-[10.5px] uppercase tracking-[0.18em] font-semibold hover:bg-teak transition-colors"
                          >
                            <span>View Piece</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid-5'
                    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'
                    : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                }
              >
                {filteredItems.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {productsData.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={activePage <= 1}
                  onClick={() => updateFilter({ page: activePage - 1 })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none border border-hairline bg-alabaster text-xs uppercase tracking-[0.12em] disabled:opacity-40 hover:border-charcoal hover:-translate-y-0.5 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="text-xs text-stone px-3">
                  Page {productsData.page} of {productsData.totalPages}
                </span>
                <button
                  type="button"
                  disabled={activePage >= productsData.totalPages}
                  onClick={() => updateFilter({ page: activePage + 1 })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-hairline bg-alabaster text-xs uppercase tracking-[0.12em] disabled:opacity-40 hover:border-charcoal"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
