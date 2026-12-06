import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { useCart } from '../context/CartContext';
import { formatINR, formatStockStatus } from '../utils/formatters';

export default function ProductCard({ product }) {
  const { addToCart, setQuickViewProduct, wishlist, toggleWishlist } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0] || {};
  const categoryName = product.category?.name || 'Bespoke Edition';
  const isWishlisted = wishlist.includes(product.slug);

  const discountPct =
    product.price && product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const handleAddToBag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.finishOptions?.[0] || '', 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <article className="group rounded-none bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.08)] hover:shadow-[0_20px_44px_-12px_rgba(20,19,17,0.22)] hover:border-teak/50 hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col overflow-hidden">
      <Link
        to={`/furniture/${encodeURIComponent(product.slug)}`}
        className="block aspect-[4/3] overflow-hidden bg-linen relative"
      >
        <EditorialImage
          src={primaryImage.url}
          alt={primaryImage.alt || product.name}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        {/* Top-left badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
          {discountPct > 0 && (
            <span className="px-2.5 py-0.5 bg-charcoal text-ivory text-[10px] font-semibold uppercase tracking-[0.14em]">
              -{discountPct}%
            </span>
          )}
          <span className="px-2.5 py-0.5 bg-ivory/95 backdrop-blur-sm border border-hairline text-[9.5px] font-medium uppercase tracking-[0.18em] text-stone">
            {formatStockStatus(product.stockStatus)}
          </span>
        </div>

        {/* Top-right Wishlist button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.slug);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-ivory/95 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:text-teak hover:scale-105 transition-all shadow-sm"
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? 'fill-teak text-teak' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Bottom hover bar: Quick View & Add to Bag */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-charcoal/55 via-charcoal/20 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={handleQuickView}
            className="flex-1 py-2 px-3 bg-ivory text-ink text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-alabaster transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleAddToBag}
            className="flex-1 py-2 px-3 bg-charcoal text-ivory text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-teak-dark transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-teak font-medium">
            <span>{categoryName}</span>
            {product.sku && <span className="text-mute tabular-price">{product.sku}</span>}
          </div>

          <h3 className="font-editorial text-xl sm:text-2xl font-normal text-ink leading-snug line-clamp-2">
            <Link
              to={`/furniture/${encodeURIComponent(product.slug)}`}
              className="hover:text-teak transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          {product.materials?.[0] && (
            <p className="text-xs text-mute">{product.materials[0]}</p>
          )}
        </div>

        <div className="pt-3 border-t border-line flex items-baseline gap-2.5 tabular-price">
          {product.price !== null && product.price !== undefined ? (
            <>
              <span className="text-base font-semibold text-ink">
                {formatINR(product.price, product.currency)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs text-mute line-through">
                  {formatINR(product.compareAtPrice, product.currency)}
                </span>
              )}
            </>
          ) : (
            <span className="text-xs uppercase tracking-[0.16em] text-mute font-medium">
              Price on Bespoke Quote
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
