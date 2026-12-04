import { Star, BadgeCheck } from 'lucide-react';
import EditorialImage from './EditorialImage';

export default function TestimonialCard({ story }) {
  return (
    <article className="rounded-2xl bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.07)] flex flex-col justify-between overflow-hidden">
      <div>
        <div className="aspect-[16/10] bg-linen overflow-hidden relative">
          <EditorialImage src={story.image} alt={`${story.name} residence showcase`} />
          <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-charcoal/85 backdrop-blur-sm text-ivory text-[10px] uppercase tracking-[0.14em]">
            <BadgeCheck className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
            <span>{story.badgeLabel || 'Sample Patron Showcase'}</span>
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 text-brass" aria-label={`Rated ${story.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-brass text-brass" aria-hidden="true" />
              ))}
            </div>
            <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
              {story.area}
            </span>
          </div>

          <blockquote className="text-sm text-charcoal/90 leading-relaxed font-normal">
            “{story.quote}”
          </blockquote>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-hairline bg-linen/40 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-charcoal">{story.name}</p>
          <p className="text-xs text-stone">{story.product}</p>
        </div>
      </div>
    </article>
  );
}
