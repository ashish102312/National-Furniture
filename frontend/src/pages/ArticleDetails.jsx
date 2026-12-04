import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { api } from '../services/api';
import EditorialImage from '../components/EditorialImage';
import { formatDate } from '../utils/formatters';

export default function ArticleDetails() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');
    api
      .getArticleBySlug(slug)
      .then((res) => {
        if (mounted) setArticle(res.data);
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Article not found.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        <div className="h-10 bg-linen animate-pulse w-3/4" />
        <div className="aspect-[16/9] bg-linen animate-pulse" />
        <div className="h-40 bg-linen animate-pulse" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-editorial text-4xl text-charcoal">Essay Not Found</h1>
        <p className="text-sm text-stone">{error}</p>
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-ivory text-xs uppercase tracking-[0.16em]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Journal</span>
        </Link>
      </div>
    );
  }

  const paragraphs = (article.body || article.summary || '').split(/\n\s*\n/).filter(Boolean);

  return (
    <article className="bg-ivory py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted hover:text-charcoal"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Journal Essays</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-teak">
            <span>{article.category}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{article.readTime}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{formatDate(article.createdAt)}</span>
          </div>

          <h1 className="font-editorial heading-section font-normal text-charcoal">
            {article.title}
          </h1>

          <p className="text-sm text-stone">By {article.author}</p>
        </header>

        <div className="aspect-[16/10] rounded-2xl bg-linen border border-hairline overflow-hidden">
          <EditorialImage src={article.coverImage} alt={article.title} eager />
        </div>

        <div className="space-y-5 text-base text-charcoal/90 leading-relaxed">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="pt-8 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/furniture"
            className="px-6 py-3 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] hover:bg-teak-dark transition-colors"
          >
            Explore Handcrafted Teak
          </Link>
          <Link
            to="/design-services#consultation"
            className="text-xs uppercase tracking-[0.16em] font-semibold text-teak hover:text-charcoal"
          >
            Book Studio Consultation →
          </Link>
        </div>
      </div>
    </article>
  );
}
