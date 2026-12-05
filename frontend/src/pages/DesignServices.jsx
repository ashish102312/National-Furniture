import { useState } from 'react';
import {
  Compass,
  Layers,
  Ruler,
  Clock,
  CheckCircle2,
  Home as HomeIcon,
  UtensilsCrossed,
  Building2,
  Briefcase,
  Store,
  ArrowRight,
} from 'lucide-react';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import CostEstimator from '../components/CostEstimator';
import ConsultationForm from '../components/ConsultationForm';

const DELIVERABLES = [
  {
    icon: Compass,
    title: '01 · Consultation & Site Audit',
    description:
      'On-site architectural laser measurements, electrical & HVAC coordination, daylight study, and lifestyle brief.',
  },
  {
    icon: Layers,
    title: '02 · 3D Photorealistic Design',
    description:
      'Full 3D spatial renders, physical timber & fabric swatch boards, bespoke wardrobe elevations, and transparent BOQs.',
  },
  {
    icon: Clock,
    title: '03 · 45-Day Handover Schedule',
    description:
      'Precision fabrication in our Bengaluru workshop, site carpentry execution, lighting installation, and white-glove styling.',
  },
];

const SPECIALIZED_CAPABILITIES = [
  {
    id: 'turnkey-homes',
    group: 'Residential Architecture',
    title: 'Turnkey Home Interiors',
    icon: HomeIcon,
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    description:
      'Complete design-to-handover interiors for villas, penthouses, and apartments—bespoke millwork, kitchens, wardrobes, and loose furniture.',
  },
  {
    id: 'space-planning',
    group: 'Residential Architecture',
    title: 'Space Planning & 3D VR',
    icon: Compass,
    image:
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=80',
    description:
      'Walk through photorealistic 3D spatial models and daylight simulations before a single piece of timber is cut.',
  },
  {
    id: 'bespoke-teak',
    group: 'Residential Architecture',
    title: 'Bespoke Teak Furniture',
    icon: Ruler,
    image:
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1000&q=80',
    description:
      'Custom-dimension dining slabs, modular sofas, and heirloom joinery crafted from 8–10% kiln-dried Nilambur & Burma teak.',
  },
  {
    id: 'restaurants-cafes',
    group: 'Commercial & Hospitality',
    title: 'Restaurants & Cafés',
    icon: UtensilsCrossed,
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    description:
      'Durable solid-wood dining booths, bar counters, acoustic wall panelling, and warm hospitality lighting built for high footfall.',
  },
  {
    id: 'hotels-hospitality',
    group: 'Commercial & Hospitality',
    title: 'Hotels & Hospitality',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
    description:
      'Boutique hotel suites, lobby lounges, and custom headboards engineered for timeless guest comfort and easy maintenance.',
  },
  {
    id: 'offices-workspaces',
    group: 'Commercial & Hospitality',
    title: 'Offices & Workspaces',
    icon: Briefcase,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    description:
      'Executive boardrooms, acoustic cabins, and ergonomic teak & leather workstations tailored for corporate tech hubs.',
  },
  {
    id: 'retail-showrooms',
    group: 'Commercial & Hospitality',
    title: 'Retail Shops & Showrooms',
    icon: Store,
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    description:
      'Architectural display plinths, custom shelving, and brand-aligned spatial storytelling for flagship retail stores.',
  },
];

export default function DesignServices() {
  const [selectedService, setSelectedService] = useState('Turnkey Full-Home Interiors');

  const handleSelectCapability = (title) => {
    setSelectedService(title);
    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-br from-ink via-espresso to-ink text-paper">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,161,92,0.18),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative wrap py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow text-brass">Interior Architecture Studio</p>
            <h1 className="font-display heading-hero font-normal text-paper">
              Complete Interior Architecture
            </h1>
            <p className="text-base text-paper/80 leading-relaxed">
              We partner with homeowners, architects, and commercial patrons across Bengaluru to
              design and execute calm, enduring interiors anchored in solid timber and natural stone.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] bg-linen border border-line overflow-hidden">
              <EditorialImage
                src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80"
                alt="Turnkey architectural residence designed by National Furniture & Interiors"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Capabilities */}
      <section className="py-16 lg:py-24 border-b border-line bg-paper">
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-line bg-ivory text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              <Compass className="w-3.5 h-3.5 text-teak" aria-hidden="true" />
              <span>Specialized Capabilities</span>
            </span>
            <h2 className="font-display heading-section text-ink">
              Residential, Commercial &amp; Hospitality Expertise
            </h2>
            <p className="text-sm sm:text-base text-mute leading-relaxed">
              From turnkey luxury residences to high-energy bistros, corporate tech hubs, and
              boutique hotels, our team of architects and master craftsmen delivers state-of-the-art
              results across Bengaluru.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIALIZED_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.id}
                  id={cap.id}
                  className="group bg-ivory border border-line hover:border-teak/60 transition-colors flex flex-col justify-between overflow-hidden scroll-mt-24"
                >
                  <div>
                    <div className="aspect-[16/10] bg-linen overflow-hidden relative">
                      <EditorialImage
                        src={cap.image}
                        alt={cap.title}
                        className="transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-paper/95 border border-line text-[10px] uppercase tracking-[0.16em] text-teak font-semibold">
                        {cap.group}
                      </span>
                    </div>
                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-teak shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-2xl text-ink">{cap.title}</h3>
                      </div>
                      <p className="text-sm text-mute leading-relaxed">{cap.description}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => handleSelectCapability(cap.title)}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-teak hover:text-ink transition-colors"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-20 border-b border-line bg-ivory">
        <div className="wrap">
          <SectionHeading
            eyebrow="Our Methodology"
            title="Three Structured Phases from Blueprint to Handover"
            description="Every stage carries sign-off checkpoints so spatial scale, material quality, and itemized costs remain predictable."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERABLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-7 bg-paper border border-line space-y-4">
                  <div className="w-11 h-11 border border-line bg-ivory flex items-center justify-center">
                    <Icon className="w-5 h-5 text-teak" aria-hidden="true" />
                  </div>
                  <h2 className="font-editorial text-2xl text-ink">{item.title}</h2>
                  <p className="text-sm text-mute leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cost Estimator */}
      <CostEstimator
        onBookWithQuote={(summary) => {
          setSelectedService(summary);
          document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* Consultation Form */}
      <section id="consultation" className="py-16 lg:py-24 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-paper border border-line p-6 sm:p-10">
            <div className="space-y-2 mb-6 pb-6 border-b border-line">
              <p className="eyebrow text-teak">Schedule Your Walkthrough</p>
              <h2 className="font-display heading-section font-normal text-ink">
                Book Your Complimentary Design Consultation
              </h2>
              <p className="text-sm text-mute">
                Share your property status and timeline to arrange a 3D spatial planning session at
                our HSR Layout Experience Studio in Bengaluru.
              </p>
            </div>

            <ConsultationForm
              sourcePage="/design-services"
              defaultInterest={selectedService}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
