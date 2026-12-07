import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductReviews from '../components/ProductReviews';
import {
  ArrowLeft,
  Ruler,
  Clock,
  ShieldCheck,
  Layers,
  Truck,
  Phone,
  MessageCircle,
  Maximize2,
  X,
  Check,
  Sparkles,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  MapPin,
} from 'lucide-react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import EditorialImage from '../components/EditorialImage';
import ProductCard from '../components/ProductCard';
import ConsultationForm from '../components/ConsultationForm';
import ProductDetailsSkeleton from '../components/skeletons/ProductDetailsSkeleton';
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton';
import { SkeletonRegion } from '../components/skeletons/SkeletonBlock';
import { formatINR, formatStockStatus } from '../utils/formatters';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [completeTheLook, setCompleteTheLook] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToBag, setAddedToBag] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingRelated, setLoadingRelated] = useState(true);
  const [error, setError] = useState('');
  const commissionRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    async function loadProduct() {
      setLoading(true);
      setLoadingRelated(true);
      setError('');
      try {
        const res = await api.getProductBySlug(slug);
        if (!mounted) return;
        const prod = res.data;
        setProduct(prod);
        setActiveImgIdx(0);
        setSelectedFinish(prod?.finishOptions?.[0] || '');
        setLoading(false);

        try {
          const relRes = await api.getProducts({ limit: 12 });
          if (mounted) {
            const all = (relRes.data?.items || []).filter((p) => p.slug !== slug);
            const sameCat = all.filter((p) => p.category?.slug === prod?.category?.slug);
            const otherCat = all.filter((p) => p.category?.slug !== prod?.category?.slug);
            setRelated((sameCat.length ? sameCat : all).slice(0, 3));
            setCompleteTheLook(otherCat.slice(0, 3));

            try {
              const key = 'nfi_recently_viewed';
              const prev = JSON.parse(localStorage.getItem(key) || '[]');
              const filtered = prev.filter((p) => p.slug !== prod.slug);
              setRecentlyViewed(filtered.slice(0, 3));
              const next = [prod, ...filtered].slice(0, 6);
              localStorage.setItem(key, JSON.stringify(next));
            } catch {
              // ignore storage errors
            }
          }
        } finally {
          if (mounted) setLoadingRelated(false);
        }
      } catch (err) {
        if (!mounted) return;
        setError(err.message || 'Could not load this piece.');
        setLoading(false);
        setLoadingRelated(false);
      }
    }
    loadProduct();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (error || !product) {
    return (
      <div className="wrap py-20 text-center space-y-5">
        <h1 className="font-display text-4xl text-ink">Piece Not Found</h1>
        <p className="text-sm text-mute">{error || 'This catalogue edition is currently unavailable.'}</p>
        <Link to="/furniture" className="btn-dark">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [{ url: '', alt: product.name }];
  const activeImage = images[activeImgIdx] || images[0];
  const savings =
    product.price && product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0;
  const whatsappText = encodeURIComponent(
    `Hello National Furniture & Interiors, I would like to enquire about "${product.name}" (SKU: ${product.sku})${
      selectedFinish ? ` in ${selectedFinish}` : ''
    }.`
  );

  return (
    <div className="bg-ivory">
      <div className="wrap py-10 lg:py-14">
        {/* Breadcrumb */}
        <nav
          className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-mute"
          aria-label="Breadcrumb"
        >
          <Link to="/furniture" className="hover:text-ink inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Catalogue</span>
          </Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                to={`/furniture?category=${encodeURIComponent(product.category.slug)}`}
                className="hover:text-ink"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-ink truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="group relative aspect-[4/3] rounded-2xl bg-linen border border-line shadow-[0_12px_36px_-12px_rgba(38,35,31,0.14)] overflow-hidden">
              <EditorialImage
                src={activeImage.url}
                alt={activeImage.alt || product.name}
                eager
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Enlarge product image"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-paper/90 backdrop-blur-sm border border-line text-xs text-ink hover:bg-ink hover:text-paper transition-colors shadow-sm"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                      idx === activeImgIdx
                        ? 'border-teak shadow-sm'
                        : 'border-line opacity-75 hover:opacity-100'
                    }`}
                  >
                    <EditorialImage src={img.url} alt={img.alt || `${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Specifications & Commission Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-paper border border-line shadow-[0_8px_28px_-12px_rgba(38,35,31,0.08)] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.16em]">
                <span className="text-teak font-semibold">
                  {product.category?.name || 'Bespoke Furniture'}
                </span>
                <span className="px-3 py-1 rounded-full bg-ivory border border-line text-[10.5px] text-ink">
                  {formatStockStatus(product.stockStatus)}
                </span>
              </div>

              <div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-light text-ink leading-[1.1]">
                  {product.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-mute">
                  <span>SKU: {product.sku}</span>
                  {product.collection && (
                    <>
                      <span>·</span>
                      <span>{product.collection}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-line">
                <div className="flex flex-wrap items-baseline gap-3 tabular-price">
                  <span className="text-3xl font-semibold text-ink">
                    {formatINR(product.price, product.currency)}
                  </span>
                  {savings > 0 && (
                    <>
                      <span className="text-sm text-mute line-through">
                        {formatINR(product.compareAtPrice, product.currency)}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-sage/15 text-sage text-xs font-semibold">
                        Save {formatINR(savings, product.currency)}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-mute">
                  Inclusive of white-glove in-home setup · 0% No-Cost EMI options available
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-stone leading-relaxed">
                {product.description || product.shortDescription}
              </p>

              {/* Finish Selector */}
              {product.finishOptions?.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-ink font-semibold">
                    Select Finish: <span className="text-teak">{selectedFinish}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.finishOptions.map((finish) => {
                      const active = selectedFinish === finish;
                      return (
                        <button
                          key={finish}
                          type="button"
                          onClick={() => setSelectedFinish(finish)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs border transition-all ${
                            active
                              ? 'bg-ink text-paper border-ink shadow-sm'
                              : 'bg-ivory text-ink border-line hover:border-ink'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 text-brass" aria-hidden="true" />}
                          <span>{finish}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Buttons: Quantity + Add to Bag + Wishlist + Instant Buy Now */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center border border-line bg-ivory h-11">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3 h-full text-ink hover:bg-linen"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium tabular-price">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="px-3 h-full text-ink hover:bg-linen"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, selectedFinish, quantity);
                      setAddedToBag(true);
                      setTimeout(() => setAddedToBag(false), 1800);
                    }}
                    className="flex-1 h-11 bg-ink text-paper text-xs font-semibold uppercase tracking-[0.16em] hover:bg-teak transition-colors flex items-center justify-center gap-2"
                  >
                    {addedToBag ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                    <span>{addedToBag ? 'Added to Bag' : 'Add to Bag'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.slug)}
                    aria-label="Toggle wishlist"
                    className="h-11 w-11 border border-line bg-ivory flex items-center justify-center text-ink hover:border-ink transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        wishlist.includes(product.slug) ? 'fill-teak text-teak' : ''
                      }`}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, selectedFinish, quantity);
                    navigate('/checkout');
                  }}
                  className="w-full h-11 bg-teak text-paper text-xs font-semibold uppercase tracking-[0.16em] hover:bg-teak-dark transition-colors"
                >
                  Instant Checkout · Buy Now
                </button>

                {/* PIN Code Delivery Checker */}
                <div className="p-3.5 bg-ivory border border-line space-y-2">
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-mute font-semibold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-teak" />
                    <span>Check Delivery &amp; Installation Date</span>
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter 6-digit PIN Code"
                      className="flex-1 bg-paper border border-line px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-teak"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (pincode.length !== 6) {
                          setPincodeMsg('Please enter a valid 6-digit PIN code.');
                        } else if (pincode.startsWith('560')) {
                          setPincodeMsg(`Free White-Glove Delivery & Setup in Bengaluru (${pincode}) within 5–7 days.`);
                        } else {
                          setPincodeMsg(`Insured Pan-India Delivery to ${pincode} in 10–14 business days.`);
                        }
                      }}
                      className="px-4 py-1.5 bg-ink text-paper text-[11px] font-semibold uppercase tracking-wider hover:bg-teak"
                    >
                      Check
                    </button>
                  </div>
                  {pincodeMsg && <p className="text-xs text-sage font-medium">{pincodeMsg}</p>}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    commissionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="w-full btn-line py-2.5 text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-teak" aria-hidden="true" />
                  <span>Request Custom Quote &amp; Studio Viewing</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`https://wa.me/919663628302?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-line py-2.5 text-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                  <a href="tel:+919663628302" className="btn-line py-2.5 text-xs">
                    <Phone className="w-3.5 h-3.5 text-teak" aria-hidden="true" />
                    <span>Call Studio</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Key Specs */}
            <div className="rounded-2xl bg-paper border border-line divide-y divide-line text-sm overflow-hidden">
              {product.dimensions && (
                <div className="p-4 flex items-start gap-3">
                  <Ruler className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-mute">Standard Dimensions</p>
                    <p className="text-ink font-medium mt-0.5">{product.dimensions}</p>
                  </div>
                </div>
              )}

              {product.materials?.length > 0 && (
                <div className="p-4 flex items-start gap-3">
                  <Layers className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-mute">Materials &amp; Joinery</p>
                    <p className="text-ink font-medium mt-0.5">{product.materials.join(' · ')}</p>
                  </div>
                </div>
              )}

              <div className="p-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-mute">Crafting Timeline</p>
                  <p className="text-ink font-medium mt-0.5">
                    {product.leadTime || '4–6 weeks bespoke crafting'}
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3">
                <Truck className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-mute">Delivery &amp; Warranty</p>
                  <p className="text-mute text-xs mt-0.5">
                    Free white-glove in-home installation &amp; 10-Year Structural Teak Warranty.
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3 bg-ivory/60">
                <ShieldCheck className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-stone">
                  Visit our HSR Layout Experience Studio (Bengaluru) to inspect timber &amp; fabric
                  swatches in person.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bespoke Commission / Dimension Enquiry */}
        <section ref={commissionRef} className="mt-16 pt-14 border-t border-line scroll-mt-24">
          <div className="max-w-3xl mx-auto rounded-2xl bg-paper border border-line shadow-[0_8px_28px_-12px_rgba(38,35,31,0.08)] p-6 sm:p-10">
            <div className="space-y-2 mb-6 pb-6 border-b border-line">
              <p className="eyebrow text-teak">Commission This Piece</p>
              <h2 className="font-display text-3xl sm:text-4xl text-ink">
                Request Custom Dimensions or Studio Viewing
              </h2>
              <p className="text-sm text-mute">
                Enquire about <strong>{product.name}</strong>
                {selectedFinish ? ` in ${selectedFinish}` : ''}. Our studio architects will share
                swatches, scale drawings, and an itemized quote.
              </p>
            </div>

            <ConsultationForm
              sourcePage={`/furniture/${product.slug}`}
              defaultInterest="Custom Dimension Piece"
              compact
            />
          </div>
        </section>

        {/* Related Pieces: You May Also Like */}
        {(loadingRelated || related.length > 0) && (
          <section className="mt-16 pt-14 border-t border-line">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow text-teak mb-1">You May Also Like</p>
                <h2 className="h-lg text-ink">Similar Signature Pieces</h2>
              </div>
              <Link to="/furniture" className="text-xs uppercase tracking-[0.14em] underline hover:text-teak">
                View All →
              </Link>
            </div>
            {loadingRelated ? (
              <SkeletonRegion
                label="Loading similar pieces"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {Array.from({ length: 3 }).map((_, idx) => (
                  <ProductCardSkeleton key={idx} />
                ))}
              </SkeletonRegion>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((item) => (
                  <ProductCard key={item._id} product={item} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Complete the Look */}
        {completeTheLook.length > 0 && (
          <section className="mt-16 pt-14 border-t border-line">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow text-teak mb-1">Complete the Look</p>
                <h2 className="h-lg text-ink">Complementary Room Pairings</h2>
              </div>
              <Link to="/collections" className="text-xs uppercase tracking-[0.14em] underline hover:text-teak">
                Explore Collections →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {completeTheLook.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-16 pt-14 border-t border-line">
            <div className="mb-8">
              <p className="eyebrow text-teak mb-1">Continue Browsing</p>
              <h2 className="h-lg text-ink">Recently Viewed Pieces</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentlyViewed.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product view"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom view"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-paper text-ink hover:bg-teak hover:text-paper transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-4xl w-full aspect-[4/3] rounded-2xl overflow-hidden bg-linen border border-paper/20"
            onClick={(e) => e.stopPropagation()}
          >
            <EditorialImage src={activeImage.url} alt={activeImage.alt || product.name} eager />
          </div>
        </div>
      )}

      <div className="wrap pb-16">
        <ProductReviews slug={product.slug} />
      </div>
    </div>
  );
}
