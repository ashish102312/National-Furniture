import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton';
import { SkeletonRegion } from '../components/skeletons/SkeletonBlock';

export default function Wishlist() {
  const { wishlist } = useCart();
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProducts({ limit: 50 })
      .then((res) => setAllProducts(res.data?.items || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const savedProducts = allProducts.filter((p) => wishlist.includes(p.slug));
  const popularSuggestions = allProducts.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="bg-ivory min-h-[75vh]">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-br from-ink via-espresso to-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,161,92,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative wrap py-12 lg:py-16">
          <p className="eyebrow text-brass mb-2">Your Curated Selection</p>
          <h1 className="font-display heading-section text-paper">Saved Furniture &amp; Suites</h1>
          <p className="mt-2 text-sm sm:text-base text-paper/80">
            {savedProducts.length > 0
              ? `${savedProducts.length} saved piece${savedProducts.length === 1 ? '' : 's'} in your wishlist.`
              : 'No pieces saved yet. Explore our Bengaluru showroom pieces to build your wishlist.'}
          </p>
        </div>
      </section>

      <section className="wrap py-12 lg:py-16">
        {loading ? (
          <SkeletonRegion
            label="Loading saved wishlist"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {Array.from({ length: 3 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </SkeletonRegion>
        ) : savedProducts.length === 0 ? (
          <div className="max-w-xl mx-auto bg-paper border border-line p-8 sm:p-12 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full border border-line bg-ivory flex items-center justify-center">
              <Heart className="w-6 h-6 text-teak" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl text-ink">Your Wishlist is Empty</h2>
            <p className="text-sm text-mute leading-relaxed">
              Save your favorite bespoke teak dining sets, architectural sofas, and bedroom suites as
              you browse our Bengaluru collections.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/furniture" className="btn-dark text-xs uppercase tracking-[0.14em]">
                <span>Explore Furniture Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/collections" className="btn-line text-xs uppercase tracking-[0.14em]">
                Browse Curated Suites
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {popularSuggestions.length > 0 && (
          <div className="mt-16 pt-14 border-t border-line">
            <p className="eyebrow text-teak mb-1">Bengaluru Architectural Favorites</p>
            <h2 className="h-lg text-ink mb-8">Pieces Frequently Added to Wishlists</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularSuggestions.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
