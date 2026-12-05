import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import EditorialImage from '../components/EditorialImage';
import { formatINR } from '../utils/formatters';

const PROMO_CODES = {
  EXTRA10K: 10000,
  NFI10: 0.1,
  PRIVILEGE15: 0.15,
};

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [promoMsg, setPromoMsg] = useState('');
  const navigate = useNavigate();

  const discount = (() => {
    if (!appliedCode) return 0;
    const val = PROMO_CODES[appliedCode];
    if (!val) return 0;
    return val < 1 ? Math.round(subtotal * val) : Math.min(val, subtotal);
  })();

  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedCode(code);
      setPromoMsg(`Code ${code} applied.`);
    } else {
      setAppliedCode('');
      setPromoMsg('Invalid code. Try EXTRA10K, NFI10, or PRIVILEGE15.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="wrap py-20 text-center space-y-5">
        <div className="w-16 h-16 mx-auto border border-line bg-paper flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-teak" aria-hidden="true" />
        </div>
        <h1 className="font-display text-4xl text-ink">Your Bag is Empty</h1>
        <p className="text-sm text-mute max-w-md mx-auto">
          Explore our bespoke solid-teak seating, dining tables, and bedroom suites to add pieces
          to your bag.
        </p>
        <Link to="/furniture" className="btn-dark">
          <span>Browse Furniture Collection</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory py-12 lg:py-16">
      <div className="wrap">
        <div className="pb-6 border-b border-line flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-teak mb-1">Atelier Bag</p>
            <h1 className="font-display heading-section text-ink">Shopping Bag</h1>
          </div>
          <Link to="/furniture" className="text-xs uppercase tracking-[0.14em] underline hover:text-teak">
            Continue Shopping →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="bg-paper border border-line p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <Link
                  to={`/furniture/${encodeURIComponent(item.slug)}`}
                  className="w-full sm:w-32 aspect-[4/3] bg-linen overflow-hidden shrink-0"
                >
                  <EditorialImage src={item.image} alt={item.name} />
                </Link>

                <div className="flex-1 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-mute">{item.sku}</p>
                  <h2 className="font-editorial text-xl text-ink">
                    <Link to={`/furniture/${encodeURIComponent(item.slug)}`} className="hover:text-teak">
                      {item.name}
                    </Link>
                  </h2>
                  <p className="text-xs text-stone">Finish: {item.finish}</p>
                  <p className="text-sm font-semibold text-ink tabular-price pt-1">
                    {item.price ? formatINR(item.price, item.currency) : 'Bespoke Quote'}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="flex items-center border border-line bg-ivory">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, -1)}
                      aria-label="Decrease quantity"
                      className="p-2 text-ink hover:bg-linen"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium tabular-price">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-ink hover:bg-linen"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label={`Remove ${item.name}`}
                    className="p-2 text-mute hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 bg-paper border border-line p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-2xl text-ink pb-3 border-b border-line">
              Order Summary
            </h2>

            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label className="block text-xs uppercase tracking-[0.14em] text-mute">
                Privilege / Promo Code
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-mute absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="EXTRA10K"
                    className="w-full pl-8 pr-3 py-2 bg-ivory border border-line text-xs uppercase focus:outline-none focus:border-teak"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-ink text-paper text-xs uppercase tracking-[0.14em] hover:bg-teak"
                >
                  Apply
                </button>
              </div>
              {promoMsg && <p className="text-xs text-teak">{promoMsg}</p>}
            </form>

            <div className="space-y-2.5 pt-3 border-t border-line text-sm">
              <div className="flex justify-between text-stone">
                <span>Subtotal</span>
                <span className="tabular-price">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sage font-medium">
                  <span>Privilege Discount ({appliedCode})</span>
                  <span className="tabular-price">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone">
                <span>White-Glove Delivery</span>
                <span className="text-sage font-medium">Complimentary</span>
              </div>
              <div className="pt-3 border-t border-line flex justify-between text-base font-semibold text-ink">
                <span>Total Payable</span>
                <span className="tabular-price">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout', { state: { appliedCode, discount } })}
              className="w-full btn-dark py-3.5"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-2.5 text-xs text-mute pt-2">
              <ShieldCheck className="w-4 h-4 text-teak shrink-0 mt-0.5" />
              <span>10-Year Structural Warranty &amp; encrypted checkout.</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
