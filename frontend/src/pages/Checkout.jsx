import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/formatters';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / QR (GPay, PhonePe, Paytm)', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card (0% EMI Available)', icon: CreditCard },
  { id: 'netbanking', label: 'NetBanking (All Major Indian Banks)', icon: Building2 },
  { id: 'cod', label: 'Pay on White-Glove Delivery / Studio', icon: Banknote },
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { state } = useLocation();
  const discount = state?.discount || 0;
  const total = Math.max(0, subtotal - discount);

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Bengaluru',
    pincode: '',
    upiId: '',
  });
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim() || !form.pincode.trim()) {
      setError('Please fill in all required delivery fields.');
      return;
    }
    setError('');
    setProcessing(true);

    // Simulate payment gateway authorization & create order reference
    await new Promise((r) => setTimeout(r, 900));
    const orderId = `NFI-${Date.now().toString().slice(-6)}`;
    const snapshot = {
      orderId,
      customer: { ...form },
      paymentMethod,
      items: [...items],
      subtotal,
      discount,
      total,
      createdAt: new Date().toISOString(),
    };
    setOrder(snapshot);
    clearCart();
    setProcessing(false);
  };

  if (order) {
    return (
      <div className="wrap py-16 lg:py-20">
        <div className="max-w-2xl mx-auto bg-paper border border-line p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-sage">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <p className="eyebrow text-teak">Order Confirmed</p>
              <h1 className="font-display text-3xl text-ink">Thank You, {order.customer.fullName}</h1>
            </div>
          </div>

          <div className="p-4 bg-ivory border border-line text-sm space-y-1">
            <p>
              <span className="text-mute">Order Reference:</span>{' '}
              <strong className="text-ink">{order.orderId}</strong>
            </p>
            <p>
              <span className="text-mute">Payment Mode:</span>{' '}
              <strong className="text-ink uppercase">{order.paymentMethod}</strong> (Demo Gateway)
            </p>
            <p>
              <span className="text-mute">Delivery Address:</span> {order.customer.address},{' '}
              {order.customer.city} – {order.customer.pincode}
            </p>
          </div>

          <div className="space-y-2 border-t border-line pt-4 text-sm">
            {order.items.map((i) => (
              <div key={i.key} className="flex justify-between">
                <span>
                  {i.name} × {i.quantity}
                </span>
                <span className="font-medium tabular-price">{formatINR(i.price * i.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between pt-3 border-t border-line text-base font-semibold">
              <span>Total</span>
              <span className="tabular-price">{formatINR(order.total)}</span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link to="/furniture" className="btn-dark">
              Continue Exploring
            </Link>
            <Link to="/" className="btn-line">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="wrap py-20 text-center space-y-4">
        <h1 className="font-display text-3xl text-ink">No items in bag for checkout</h1>
        <Link to="/furniture" className="btn-dark">
          Browse Furniture
        </Link>
      </div>
    );
  }

  const inputClass =
    'w-full bg-ivory border border-line px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-teak';

  return (
    <div className="bg-ivory py-12 lg:py-16">
      <div className="wrap">
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-mute hover:text-ink mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Bag</span>
        </Link>

        <h1 className="font-display heading-section text-ink mb-8">
          Secure Checkout &amp; Payment Gateway
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            {/* Delivery Details */}
            <section className="bg-paper border border-line p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl text-ink pb-3 border-b border-line">
                1. Delivery &amp; Contact Details
              </h2>

              {error && (
                <p className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    className={inputClass}
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                  Street Address / Apartment *
                </label>
                <textarea
                  required
                  rows={2}
                  className={inputClass}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                    City *
                  </label>
                  <input
                    required
                    className={inputClass}
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                    PIN Code *
                  </label>
                  <input
                    required
                    className={inputClass}
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  />
                </div>
              </div>
            </section>

            {/* Payment Gateway */}
            <section className="bg-paper border border-line p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-line">
                <h2 className="font-display text-2xl text-ink">2. Payment Method</h2>
                <span className="inline-flex items-center gap-1 text-xs text-sage">
                  <Lock className="w-3.5 h-3.5" />
                  <span>256-Bit Encrypted (Demo)</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {PAYMENT_METHODS.map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <label
                      key={m.id}
                      className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${
                        active ? 'border-teak bg-ivory' : 'border-line hover:border-ink/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() => setPaymentMethod(m.id)}
                        className="accent-teak"
                      />
                      <Icon className="w-4 h-4 text-teak shrink-0" />
                      <span className="text-sm font-medium text-ink">{m.label}</span>
                    </label>
                  );
                })}
              </div>

              {paymentMethod === 'upi' && (
                <div className="pt-2">
                  <label className="block text-xs uppercase tracking-wider text-mute mb-1">
                    UPI ID (Optional for Demo)
                  </label>
                  <input
                    placeholder="yourname@okaxis"
                    className={inputClass}
                    value={form.upiId}
                    onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                  />
                </div>
              )}
            </section>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-5 bg-paper border border-line p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl text-ink pb-3 border-b border-line">
              Order Summary ({items.length})
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex justify-between gap-3 text-sm">
                  <div>
                    <p className="font-medium text-ink">{item.name}</p>
                    <p className="text-xs text-mute">
                      {item.finish} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium tabular-price shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-line space-y-2 text-sm">
              <div className="flex justify-between text-stone">
                <span>Subtotal</span>
                <span className="tabular-price">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sage">
                  <span>Discount</span>
                  <span className="tabular-price">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone">
                <span>White-Glove Installation</span>
                <span className="text-sage">Free</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-line text-lg font-semibold text-ink">
                <span>Total Payable</span>
                <span className="tabular-price">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full btn-dark py-4 text-sm"
            >
              {processing ? 'Authorizing Payment...' : `Pay ${formatINR(total)} & Place Order`}
            </button>

            <p className="text-[11px] text-mute flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-teak shrink-0 mt-0.5" />
              <span>
                Demo payment gateway UI. Connect Razorpay or Stripe keys in production to process
                live transactions.
              </span>
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
