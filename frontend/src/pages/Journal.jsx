import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import EditorialImage from '../components/EditorialImage';
import ArticleCardSkeleton from '../components/skeletons/ArticleCardSkeleton';
import { SkeletonRegion } from '../components/skeletons/SkeletonBlock';

export default function Journal() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getArticles()
      .then((res) => setArticles(res.data || []))
      .catch(() => {})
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
          <p className="eyebrow text-brass mb-2">The Atelier Journal</p>
          <h1 className="font-editorial heading-hero font-normal text-paper max-w-3xl">
            Notes on Timber, Proportion &amp; Interior Craft
          </h1>
          <p className="mt-4 text-base text-paper/80 max-w-2xl leading-relaxed">
            Essays from our joiners and interior architects on kiln seasoning, traditional joinery,
            natural stone care, and daylight-led residence planning.
          </p>
        </div>
      </section>

      <section className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14">
        {loading ? (
          <SkeletonRegion
            label="Loading journal essays"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {Array.from({ length: 4 }).map((_, idx) => (
              <ArticleCardSkeleton key={idx} />
            ))}
          </SkeletonRegion>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <article
                key={article._id}
                className="group rounded-2xl bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.07)] hover:shadow-[0_14px_32px_-12px_rgba(20,19,17,0.14)] hover:border-hairline-strong hover:-translate-y-0.5 transition-all duration-500 flex flex-col overflow-hidden"
              >
                <Link
                  to={`/journal/${encodeURIComponent(article.slug)}`}
                  className="aspect-[16/10] bg-linen overflow-hidden block"
                >
                  <EditorialImage
                    src={article.coverImage}
                    alt={article.title}
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-teak">
                      <span>{article.category}</span>
                      <span className="text-muted">·</span>
                      <span className="text-muted">{article.readTime}</span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl text-charcoal leading-snug">
                      <Link
                        to={`/journal/${encodeURIComponent(article.slug)}`}
                        className="hover:text-teak transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-stone leading-relaxed">{article.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs">
                    <span className="text-muted">{article.author}</span>
                    <Link
                      to={`/journal/${encodeURIComponent(article.slug)}`}
                      className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] font-semibold text-charcoal hover:text-teak"
                    >
                      <span>Read Essay</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
