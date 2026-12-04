import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';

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
  const [error, setError] = useState('');

  const activeCategory = searchParams.get('category') || '';
  const activeCollection = searchParams.get('collection') || '';
  const activeSort = searchParams.get('sort') || 'sortOrder';
  const activePage = Number(searchParams.get('page')) || 1;
  const activeSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(activeSearch);

  useEffect(() => {
    setSearchInput(activeSearch);
  }, [activeSearch]);

  useEffect(() => {
    api
      .getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {});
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
    setSearchParams({});
  };

  return (
    <div className="bg-ivory min-h-[70vh]">
      {/* Page Header */}
      <section className="border-b border-hairline bg-linen/60">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <p className="eyebrow text-teak mb-2">Atelier Catalogue (Illustrative Demo Collection)</p>
          <h1 className="font-editorial heading-section font-normal text-charcoal">
            Bespoke Furniture &amp; Architectural Suites
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone max-w-2xl leading-relaxed">
            Explore handcrafted solid-teak seating, dining monoliths, cane credenzas, and study
            editions. Every silhouette can be commissioned in custom dimensions and finishes.
          </p>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-hairline bg-alabaster sticky top-20 z-30">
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
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-ivory border border-hairline text-sm text-charcoal placeholder:text-muted focus:outline-none focus:border-teak"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] font-medium hover:bg-teak-dark transition-colors"
              >
                Search
              </button>
            </form>

            {/* Sort & Count */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-stone">
                Showing <strong className="text-charcoal">{productsData.items.length}</strong> of{' '}
                <strong className="text-charcoal">{productsData.total}</strong> pieces
              </span>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-teak" aria-hidden="true" />
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="catalog-sort"
                  value={activeSort}
                  onChange={(e) => updateFilter({ sort: e.target.value })}
                  className="rounded-full bg-ivory border border-hairline px-4 py-2 text-xs uppercase tracking-[0.12em] text-charcoal focus:outline-none focus:border-teak"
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
              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.12em] border transition-colors ${
                !activeCategory
                  ? 'bg-charcoal text-ivory border-charcoal'
                  : 'bg-ivory text-stone border-hairline hover:border-charcoal'
              }`}
            >
              All Rooms
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <button
                  key={cat._id}
                  type="button"
                  onClick={() => updateFilter({ category: isSelected ? '' : cat.slug })}
                  className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.12em] border transition-colors ${
                    isSelected
                      ? 'bg-charcoal text-ivory border-charcoal'
                      : 'bg-ivory text-stone border-hairline hover:border-charcoal'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}

            {(activeCategory || activeCollection || activeSearch) && (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-96 rounded-2xl bg-linen animate-pulse border border-hairline" />
            ))}
          </div>
        ) : productsData.items.length === 0 ? (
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
              className="px-6 py-3 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.16em]"
            >
              Reset Catalogue Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {productsData.items.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {productsData.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={activePage <= 1}
                  onClick={() => updateFilter({ page: activePage - 1 })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-hairline bg-alabaster text-xs uppercase tracking-[0.12em] disabled:opacity-40 hover:border-charcoal"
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
