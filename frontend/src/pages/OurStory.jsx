import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';

const PILLARS = [
  {
    title: 'Kiln-Seasoned Equilibrium (8–10%)',
    copy: 'Every Nilambur and Burma-grade timber board is kiln-regulated before joinery begins so dining slabs and wardrobe doors stay flat through coastal monsoons and Deccan summers.',
  },
  {
    title: 'Wedged Mortise & Tenon Joinery',
    copy: 'Instead of relying on short-lived brackets or staples, our workshop machines interlocking wood-to-wood tenons built to sustain decades of daily family life.',
  },
  {
    title: 'Honest European Textiles & Hides',
    copy: 'We upholster in breathable Belgian flax linens, wool-blend bouclés, and vegetable-tanned Italian full-grain hides selected for natural patina.',
  },
];

export default function OurStory() {
  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden border-b border-hairline bg-gradient-to-br from-ink via-espresso to-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,161,92,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-editorial heading-hero font-normal text-paper">
              Where Architectural Heritage Meets Modern Living.
            </h1>
            <p className="text-base text-paper/80 leading-relaxed">
              Founded in 1998, National Furniture &amp; Interiors began as a specialist timber
              atelier dedicated to preserving traditional Indian joinery while embracing clean
              contemporary proportions.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-none bg-linen border border-hairline/30 shadow-[0_10px_28px_-12px_rgba(20,19,17,0.3)] overflow-hidden">
              <EditorialImage
                src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1400&q=80"
                alt="Handcrafted solid wood furniture joinery in atelier"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-b border-hairline bg-alabaster">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Atelier Philosophy"
            title="Built by Hand. Preserved for Generations."
            description="Our master joiners, upholsterers, and interior architects collaborate under one roof—eliminating middlemen and ensuring direct accountability from timber log to final white-glove installation."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="p-7 rounded-2xl bg-ivory border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.07)] space-y-3">
                <Check className="w-5 h-5 text-teak" aria-hidden="true" />
                <h2 className="font-editorial text-2xl text-charcoal">{pillar.title}</h2>
                <p className="text-sm text-stone leading-relaxed">{pillar.copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/furniture"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] hover:bg-teak-dark transition-colors"
            >
              <span>Browse Bespoke Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/design-services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-charcoal text-charcoal text-xs uppercase tracking-[0.16em] hover:bg-linen transition-colors"
            >
              <span>Explore Interior Architecture</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
