import { Link } from 'react-router-dom';
import { HelpCircle, ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-teak text-paper border-b border-teak-dark/30">
      <div className="wrap py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 mx-auto sm:mx-0 text-center sm:text-left">
          <span className="text-paper/95">
            Additional up to ₹10,000 off. Use code{' '}
            <span className="font-semibold tracking-wider">EXTRA10K</span>
            <span className="mx-2 text-paper/40">·</span>
            Limited-time deal—
          </span>
          <Link
            to="/furniture"
            className="inline-flex items-center gap-1 font-medium text-paper underline underline-offset-4 hover:text-ivory transition-colors"
          >
            <span>Shop now</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </div>

        <Link
          to="/contact"
          className="hidden sm:inline-flex items-center gap-1.5 text-paper/90 hover:text-paper transition-colors"
        >
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Help</span>
        </Link>
      </div>
    </div>
  );
}
