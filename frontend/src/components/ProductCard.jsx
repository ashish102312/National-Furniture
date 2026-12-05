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
        <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-none bg-ivory/95 backdrop-blur-sm border border-hairline text-[9.5px] font-medium uppercase tracking-[0.2em] text-stone">
          {formatStockStatus(product.stockStatus)}
        </span>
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
