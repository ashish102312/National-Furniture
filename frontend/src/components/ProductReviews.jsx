import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { api } from '../services/api';
import { formatDate } from '../utils/formatters';

export default function ProductReviews({ slug }) {
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      const res = await api.getProductReviews(slug);
      setReviews(res?.data?.reviews || []);
      setAvgRating(res?.data?.avgRating || 0);
    } catch {}
  };

  useEffect(() => {
    if (slug) load();
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;
    setSubmitting(true);
    try {
      await api.createProductReview(slug, { authorName, rating, comment });
      setAuthorName('');
      setComment('');
      setRating(5);
      load();
    } catch {}
    setSubmitting(false);
  };

  return (
    <section className="pt-10 border-t border-hairline space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow text-teak">Patron Reviews</p>
          <h3 className="font-editorial text-2xl text-charcoal">
            Customer Ratings {reviews.length > 0 && `(${avgRating} ★ · ${reviews.length})`}
          </h3>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-paper border border-line p-5 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name"
            className="bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
          >
            <option value={5}>5 Stars — Exceptional</option>
            <option value={4}>4 Stars — Very Good</option>
            <option value={3}>3 Stars — Good</option>
            <option value={2}>2 Stars — Fair</option>
            <option value={1}>1 Star — Needs Improvement</option>
          </select>
        </div>
        <textarea
          required
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this piece..."
          className="w-full bg-ivory border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-teak"
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2 bg-charcoal text-ivory text-xs uppercase tracking-[0.14em] hover:bg-teak-dark disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>

      {reviews.length > 0 && (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r._id} className="bg-paper border border-line p-4 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">{r.authorName}</span>
                <span className="text-mute">{formatDate(r.createdAt)}</span>
              </div>
              <div className="flex items-center gap-0.5 text-teak">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-teak" />
                ))}
              </div>
              <p className="text-sm text-charcoal/85">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
