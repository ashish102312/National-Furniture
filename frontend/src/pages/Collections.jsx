import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { api } from '../services/api';
import { FALLBACK_COLLECTIONS } from '../data/fallbackData';
import EditorialImage from '../components/EditorialImage';
import CollectionCardSkeleton from '../components/skeletons/CollectionCardSkeleton';
import { SkeletonRegion } from '../components/skeletons/SkeletonBlock';

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getCollections()
      .then((res) => {
        const list = Array.isArray(res?.data) && res.data.length > 0 ? res.data : FALLBACK_COLLECTIONS;
        setCollections(list);
      })
      .catch(() => setCollections(FALLBACK_COLLECTIONS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-ivory min-h-[70vh]">
      <section className="relative overflow-hidden border-b border-hairline bg-gradient-to-br from-ink via-espresso to-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,161,92,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <p className="eyebrow text-brass mb-2">Curated Lookbooks</p>
          <h1 className="font-editorial heading-hero font-normal text-paper max-w-3xl">
            Signature Collections &amp; Material Stories
          </h1>
          <p className="mt-4 text-base text-paper/80 max-w-2xl leading-relaxed">
            Seasonal architectural capsules bringing together kiln-dried Nilambur teak, woven
            Malabar rattan, honed travertine, and European textiles.
          </p>
        </div>
      </section>

      <section className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-12">
        {loading ? (
          <SkeletonRegion label="Loading curated collections" className="space-y-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <CollectionCardSkeleton key={idx} reversed={idx % 2 === 1} />
            ))}
          </SkeletonRegion>
        ) : (
          collections.map((col, idx) => (
            <article
              key={col._id}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-alabaster border border-hairline shadow-[0_6px_24px_-10px_rgba(20,19,17,0.09)] overflow-hidden"
            >
              <div
                className={`lg:col-span-6 aspect-[16/11] bg-linen ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <EditorialImage src={col.coverImage} alt={col.title} />
              </div>

              <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="eyebrow text-teak">{col.season || 'Atelier Collection'}</p>
                  <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
                    {col.title}
                  </h2>
                  {col.subtitle && (
                    <p className="text-sm font-medium text-charcoal/85">{col.subtitle}</p>
                  )}
                  <p className="text-sm text-stone leading-relaxed">{col.body || col.summary}</p>

                  {col.highlights?.length > 0 && (
                    <ul className="pt-2 space-y-2">
                      {col.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-xs text-charcoal">
                          <Check className="w-4 h-4 text-teak shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <Link
                    to={`/furniture?collection=${encodeURIComponent(col.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] font-medium hover:bg-teak-dark transition-colors"
                  >
                    <span>View Pieces in This Edit</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
