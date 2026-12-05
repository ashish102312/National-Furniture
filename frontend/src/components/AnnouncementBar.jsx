import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

function AnnouncementItem() {
  return (
    <Link
      to="/furniture"
      className="inline-flex items-center gap-2 px-8 text-xs text-paper/95 hover:text-ivory transition-colors shrink-0 whitespace-nowrap"
    >
      <span>
        Additional up to ₹10,000 off. Use code{' '}
        <span className="font-semibold tracking-wider">EXTRA10K</span>
        <span className="mx-2 text-paper/40">·</span>
        Limited-time deal—
      </span>
      <span className="inline-flex items-center gap-1 font-medium text-paper underline underline-offset-4">
        <span>Shop now</span>
        <ArrowRight className="w-3 h-3" aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function AnnouncementBar() {
  return (
    <div className="bg-teak text-paper border-b border-teak-dark/30 overflow-hidden">
      <div className="py-2 flex">
        <motion.div
          className="flex w-max whitespace-nowrap will-change-transform"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        >
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0">
              <AnnouncementItem />
              <AnnouncementItem />
              <AnnouncementItem />
              <AnnouncementItem />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
