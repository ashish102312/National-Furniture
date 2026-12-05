import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Check, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import EditorialImage from './EditorialImage';
import { formatINR, formatStockStatus } from '../utils/formatters';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useCart();
  const [selectedFinish, setSelectedFinish] = useState('');
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedFinish(quickViewProduct.finishOptions?.[0] || 'Standard Finish');
      setAdded(false);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const img = quickViewProduct.images?.find((i) => i.isPrimary) || quickViewProduct.images?.[0] || {};

  const handleAdd = () => {
    addToCart(quickViewProduct, selectedFinish, 1);
    setAdded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setQuickViewProduct(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div
        className="bg-paper border border-line max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 p-2 bg-paper/90 border border-line text-ink hover:bg-ink hover:text-paper transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] md:aspect-auto bg-linen">
          <EditorialImage src={img.url} alt={quickViewProduct.name} eager />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-teak">
              <span>{quickViewProduct.category?.name || 'Bespoke'}</span>
              <span className="text-mute">{formatStockStatus(quickViewProduct.stockStatus)}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl text-ink leading-tight">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-baseline gap-2.5 tabular-price">
              <span className="text-xl font-semibold text-ink">
                {formatINR(quickViewProduct.price, quickViewProduct.currency)}
              </span>
              {quickViewProduct.compareAtPrice && quickViewProduct.compareAtPrice > quickViewProduct.price && (
                <span className="text-sm text-mute line-through">
                  {formatINR(quickViewProduct.compareAtPrice, quickViewProduct.currency)}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-stone leading-relaxed">
              {quickViewProduct.shortDescription}
            </p>

            {quickViewProduct.finishOptions?.length > 0 && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-mute font-medium">Finish</p>
                <div className="flex flex-wrap gap-1.5">
                  {quickViewProduct.finishOptions.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setSelectedFinish(f)}
                      className={`px-3 py-1.5 text-xs border transition-colors ${
                        selectedFinish === f
                          ? 'bg-ink text-paper border-ink'
                          : 'bg-ivory text-ink border-line hover:border-ink'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2.5 pt-3 border-t border-line">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full btn-dark py-3"
            >
              {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              <span>{added ? 'Added to Bag' : 'Add to Bag'}</span>
            </button>

            {added && (
              <button
                type="button"
                onClick={() => {
                  setQuickViewProduct(null);
                  navigate('/cart');
                }}
                className="w-full btn-line py-2.5 text-xs"
              >
                <span>Go to Bag &amp; Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <Link
              to={`/furniture/${encodeURIComponent(quickViewProduct.slug)}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs uppercase tracking-[0.14em] text-mute hover:text-ink pt-1 underline"
            >
              View Full Specifications
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
