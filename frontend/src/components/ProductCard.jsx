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
    <article className="group bg-paper border border-line shadow-[0_4px_20px_-8px_rgba(38,35,31,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(38,35,31,0.14)] hover:border-hairline-strong transition-all duration-500 flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-linen">
        <Link to={`/furniture/${encodeURIComponent(product.slug)}`} className="block w-full h-full">
          <EditorialImage
            src={primaryImage.url}
            alt={primaryImage.alt || product.name}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top-left badges */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 pointer-events-none">
          {discountPct > 0 && (
            <span className="px-2.5 py-0.5 bg-ink text-paper text-[10px] font-semibold tracking-wider">
              -{discountPct}%
            </span>
          )}
          {product.featured && (
            <span className="px-2.5 py-0.5 bg-paper/95 border border-sage text-sage text-[10px] font-semibold uppercase tracking-[0.14em]">
              Bestseller
            </span>
          )}
          <span className="px-2.5 py-0.5 bg-paper/95 border border-line text-ink text-[10px] uppercase tracking-[0.14em]">
            {formatStockStatus(product.stockStatus)}
          </span>
        </div>

        {/* Top-right wishlist */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.slug);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-paper/95 border border-line flex items-center justify-center text-ink hover:border-ink transition-colors shadow-sm"
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? 'fill-teak text-teak' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Bottom action bar: Quick View & Add to Bag */}
        <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleQuickView}
            className="flex items-center justify-center gap-1.5 py-2.5 bg-paper/95 backdrop-blur-sm border border-line text-ink text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-ivory transition-colors shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleAddToBag}
            className="flex items-center justify-center gap-1.5 py-2.5 bg-ink text-paper text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-teak transition-colors shadow-sm"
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
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.18em] text-teak font-medium">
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
