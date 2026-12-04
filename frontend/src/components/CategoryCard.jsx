import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EditorialImage from './EditorialImage';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/furniture?category=${encodeURIComponent(category.slug)}`}
      className="group block rounded-2xl bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(20,19,17,0.14)] hover:border-hairline-strong hover:-translate-y-0.5 transition-all duration-500 overflow-hidden"
    >
      <div className="aspect-[4/3] overflow-hidden bg-linen relative">
        <EditorialImage
          src={category.image}
          alt={category.name}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {category.itemCountLabel && (
          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-ivory/95 backdrop-blur-sm border border-hairline text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal">
            {category.itemCountLabel}
          </span>
        )}
      </div>

      <div className="p-6 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-editorial text-[26px] leading-tight font-medium text-charcoal group-hover:text-teak transition-colors">
            {category.name}
          </h3>
          {category.description && (
            <p className="mt-2 text-xs text-stone/90 line-clamp-2 leading-relaxed font-light">
              {category.description}
            </p>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 shrink-0 text-[10.5px] uppercase tracking-[0.2em] font-semibold text-teak group-hover:translate-x-1 transition-transform">
          <span>Explore Room</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
