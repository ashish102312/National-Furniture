import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Ruler, Clock, ShieldCheck, Layers } from 'lucide-react';
import { api } from '../services/api';
import EditorialImage from '../components/EditorialImage';
import ConsultationForm from '../components/ConsultationForm';
import { formatINR, formatStockStatus } from '../utils/formatters';

export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadProduct() {
      setLoading(true);
      setError('');
      try {
        const res = await api.getProductBySlug(slug);
        if (!mounted) return;
        const prod = res.data;
        setProduct(prod);
        setActiveImgIdx(0);
        setSelectedFinish(prod?.finishOptions?.[0] || '');
      } catch (err) {
        if (!mounted) return;
        setError(err.message || 'Could not load this piece.');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadProduct();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 aspect-[4/3] bg-linen animate-pulse" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-8 bg-linen animate-pulse w-3/4" />
            <div className="h-24 bg-linen animate-pulse" />
            <div className="h-48 bg-linen animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center space-y-5">
        <h1 className="font-editorial text-4xl text-charcoal">Piece Not Found</h1>
        <p className="text-sm text-stone">{error || 'This catalogue edition is currently unavailable.'}</p>
        <Link
          to="/furniture"
          className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-ivory text-xs uppercase tracking-[0.16em]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [{ url: '', alt: product.name }];
  const activeImage = images[activeImgIdx] || images[0];

  return (
    <div className="bg-ivory">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted" aria-label="Breadcrumb">
          <Link to="/furniture" className="hover:text-charcoal inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Catalogue</span>
          </Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                to={`/furniture?category=${encodeURIComponent(product.category.slug)}`}
                className="hover:text-charcoal"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-charcoal truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] rounded-2xl bg-linen border border-hairline shadow-[0_8px_28px_-10px_rgba(20,19,17,0.1)] overflow-hidden">
              <EditorialImage
                src={activeImage.url}
                alt={activeImage.alt || product.name}
                eager
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`aspect-[4/3] rounded-xl overflow-hidden border ${
                      idx === activeImgIdx ? 'border-charcoal' : 'border-hairline opacity-75 hover:opacity-100'
                    }`}
                  >
                    <EditorialImage src={img.url} alt={img.alt || `${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Specifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2 pb-6 border-b border-hairline">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.16em]">
                <span className="text-teak font-semibold">
                  {product.category?.name || 'Bespoke Furniture'}
                </span>
                <span className="text-muted">SKU: {product.sku}</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-charcoal leading-tight">
                {product.name}
              </h1>

              {product.collection && (
                <p className="text-xs uppercase tracking-[0.14em] text-stone">
                  Collection: {product.collection}
                </p>
              )}

              <div className="pt-3 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-charcoal">
                  {formatINR(product.price, product.currency)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-sm text-muted line-through">
                    {formatINR(product.compareAtPrice, product.currency)}
                  </span>
                )}
                <span className="ml-auto px-3 py-1 rounded-full bg-linen border border-hairline text-[11px] uppercase tracking-[0.14em] text-charcoal">
                  {formatStockStatus(product.stockStatus)}
                </span>
              </div>
              <p className="text-[11px] text-muted">
                Illustrative studio pricing. Final estimate confirmed upon dimension &amp; finish selection.
              </p>
            </div>

            <p className="text-sm sm:text-base text-stone leading-relaxed">
              {product.description || product.shortDescription}
            </p>

            {/* Finish Options */}
            {product.finishOptions?.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.14em] text-charcoal font-semibold">
                  Timber &amp; Upholstery Finish
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.finishOptions.map((finish) => (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`px-4 py-2 rounded-full text-xs border transition-colors ${
                        selectedFinish === finish
                          ? 'bg-charcoal text-ivory border-charcoal'
                          : 'bg-alabaster text-charcoal border-hairline hover:border-charcoal'
                      }`}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Key Specs */}
            <div className="rounded-2xl bg-alabaster border border-hairline divide-y divide-hairline text-sm overflow-hidden">
              {product.dimensions && (
                <div className="p-4 flex items-start gap-3">
                  <Ruler className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-muted">Standard Dimensions</p>
                    <p className="text-charcoal font-medium mt-0.5">{product.dimensions}</p>
                  </div>
                </div>
              )}

              {product.materials?.length > 0 && (
                <div className="p-4 flex items-start gap-3">
                  <Layers className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-muted">Materials &amp; Joinery</p>
                    <p className="text-charcoal font-medium mt-0.5">{product.materials.join(' · ')}</p>
                  </div>
                </div>
              )}

              <div className="p-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">Indicative Crafting Timeline</p>
                  <p className="text-charcoal font-medium mt-0.5">
                    {product.leadTime || '4–6 weeks bespoke crafting'}
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-muted">Atelier Assurance</p>
                  <p className="text-stone text-xs mt-0.5">
                    Custom sizing, white-glove delivery, and 10-year structural teak warranty terms available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bespoke Commission / Dimension Enquiry */}
        <section className="mt-16 pt-14 border-t border-hairline">
          <div className="max-w-3xl mx-auto rounded-2xl bg-alabaster border border-hairline shadow-[0_8px_28px_-12px_rgba(20,19,17,0.08)] p-6 sm:p-10">
            <div className="space-y-2 mb-6 pb-6 border-b border-hairline">
              <p className="eyebrow text-teak">Commission This Piece</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
                Request Custom Dimensions or Studio Viewing
              </h2>
              <p className="text-sm text-stone">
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
      </div>
    </div>
  );
}
