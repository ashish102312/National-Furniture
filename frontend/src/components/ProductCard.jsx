import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { formatINR, formatStockStatus } from '../utils/formatters';

export default function ProductCard({ product }) {
  const primaryImage =
    product.images?.find((img) => img.isPrimary) || product.images?.[0] || {};
  const categoryName = product.category?.name || 'Bespoke Edition';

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
            {product.sku && <span className="text-muted tabular-price">{product.sku}</span>}
          </div>

          <h3 className="font-editorial text-[26px] font-medium text-charcoal leading-[1.15]">
            <Link
              to={`/furniture/${encodeURIComponent(product.slug)}`}
              className="hover:text-teak transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          {product.shortDescription && (
            <p className="text-[13px] text-stone/90 leading-relaxed line-clamp-2 font-light">
              {product.shortDescription}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
          <div>
            {product.price !== null && product.price !== undefined ? (
              <div className="flex items-baseline gap-2.5 tabular-price">
                <span className="text-[15px] font-semibold tracking-tight text-charcoal">
                  {formatINR(product.price, product.currency)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-xs text-muted line-through">
                    {formatINR(product.compareAtPrice, product.currency)}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[11px] uppercase tracking-[0.18em] text-stone font-medium">
                Bespoke Quote
              </span>
            )}
          </div>

          <Link
            to={`/furniture/${encodeURIComponent(product.slug)}`}
            className="inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-charcoal hover:text-teak transition-colors"
          >
            <span>View Piece</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
