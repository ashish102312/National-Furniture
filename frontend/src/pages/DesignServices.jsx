import { Compass, Layers, Ruler, Clock, CheckCircle2 } from 'lucide-react';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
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

const SCOPES = [
  'Turnkey Apartment & Penthouse Interiors',
  'Independent Courtyard Villa Architecture',
  'Custom Kitchen, Wardrobe & Panelling Millwork',
  'Executive Offices, Boardrooms & Hospitality Lounges',
  'Loose Furniture Curation & Bespoke Upholstery',
  'Architectural Lighting & Soft Furnishings Styling',
];

export default function DesignServices() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline bg-linen/60">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow text-teak">Interior Architecture Studio</p>
            <h1 className="font-editorial heading-hero font-normal text-charcoal">
              Complete Interior Architecture
            </h1>
            <p className="text-base text-stone leading-relaxed">
              We partner with homeowners, architects, and commercial patrons across Bengaluru and
              Hyderabad to design and execute calm, enduring interiors anchored in solid timber and
              natural stone.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl bg-linen border border-hairline shadow-[0_10px_28px_-12px_rgba(20,19,17,0.12)] overflow-hidden">
              <EditorialImage
                src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80"
                alt="Turnkey architectural residence designed by National Furniture & Interiors"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-20 border-b border-hairline bg-alabaster">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Methodology"
            title="Three Structured Phases from Blueprint to Handover"
            description="Every stage carries sign-off checkpoints so spatial scale, material quality, and itemized costs remain predictable."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERABLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-7 rounded-2xl bg-ivory border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.07)] space-y-4">
                  <div className="w-11 h-11 rounded-xl border border-hairline bg-alabaster flex items-center justify-center">
                    <Icon className="w-5 h-5 text-teak" aria-hidden="true" />
                  </div>
                  <h2 className="font-editorial text-2xl text-charcoal">{item.title}</h2>
                  <p className="text-sm text-stone leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-linen/70 border border-hairline">
            <div className="flex items-center gap-2.5 mb-5">
              <Ruler className="w-5 h-5 text-teak" aria-hidden="true" />
              <h3 className="font-editorial text-2xl text-charcoal">Turnkey Capabilities</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCOPES.map((scope) => (
                <div key={scope} className="flex items-start gap-2.5 text-sm text-charcoal">
                  <CheckCircle2 className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{scope}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consultation" className="py-16 lg:py-24 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-alabaster border border-hairline shadow-[0_8px_28px_-12px_rgba(20,19,17,0.08)] p-6 sm:p-10">
            <div className="space-y-2 mb-6 pb-6 border-b border-hairline">
              <p className="eyebrow text-teak">Schedule Your Walkthrough</p>
              <h2 className="font-editorial heading-section font-normal text-charcoal">
                Book Your Complimentary Design Consultation
              </h2>
              <p className="text-sm text-stone">
                Share your property status and timeline to arrange a 3D spatial planning session at
                our Indiranagar, Whitefield, or HSR Layout studios.
              </p>
            </div>

            <ConsultationForm
              sourcePage="/design-services"
              defaultInterest="Turnkey Full-Home Interiors"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
