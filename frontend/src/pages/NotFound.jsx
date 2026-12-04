import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-ivory py-24 px-4 text-center space-y-5">
      <p className="eyebrow text-teak">404</p>
      <h1 className="font-editorial heading-section text-charcoal">Page Not Found</h1>
      <p className="text-sm text-stone max-w-md mx-auto">
        The gallery or atelier page you requested could not be located.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] hover:bg-teak-dark"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
