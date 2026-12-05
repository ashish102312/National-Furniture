import { MapPin, Phone, Clock, ExternalLink, Mail } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const STUDIOS = [
  {
    name: 'HSR Layout Experience Studio',
    city: 'Bengaluru',
    address: 'Sec-02, 24th Main Rd, opp. Purva Fairmont Apartments, BDA Layout, HSR Layout, Bengaluru, Karnataka 560102',
    phone: '+91 96636 28302',
    hours: 'Mon–Sun 10:00 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Sec-02+24th+Main+Rd+opp+Purva+Fairmont+Apartments+BDA+Layout+HSR+Layout+Bengaluru+560102',
  },
  {
    name: 'Indiranagar Flagship Studio',
    city: 'Bengaluru',
    address: '742, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    phone: '+91 80 4123 8890',
    hours: 'Tue – Sun · 10:30 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru',
  },
  {
    name: 'Whitefield Design Studio',
    city: 'Bengaluru',
    address: 'ITPL Main Road, Brookefield, Whitefield, Bengaluru 560066',
    phone: '+91 80 4123 8891',
    hours: 'Tue – Sun · 10:30 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=Whitefield+Bengaluru',
  },
  {
    name: 'HSR Layout Experience Studio',
    city: 'Bengaluru',
    address: 'Sec-02, 24th Main Rd, opp. Purva Fairmont Apartments, BDA Layout, HSR Layout, Bengaluru, Karnataka 560102',
    phone: '+91 96636 28302',
    hours: 'Mon–Sun 10:00 AM – 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=Sec-02+24th+Main+Rd+opp+Purva+Fairmont+Apartments+BDA+Layout+HSR+Layout+Bengaluru+560102',
  },
  {
    name: 'Jubilee Hills Studio',
    city: 'Hyderabad',
    address: 'Road No. 36, Jubilee Hills, Hyderabad 500033',
    phone: '+91 40 2355 8890',
    hours: 'Tue – Sun · 11:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=Jubilee+Hills+Road+36+Hyderabad',
  },
];

export default function Contact() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline bg-linen/60">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <p className="eyebrow text-teak mb-2">Experience Studios &amp; Atelier Desk</p>
          <h1 className="font-editorial heading-hero font-normal text-charcoal max-w-3xl">
            Visit Our Studios or Request Custom Dimensions
          </h1>
          <p className="mt-4 text-base text-stone max-w-2xl leading-relaxed">
            Walk through room vignettes, inspect seasoned teak &amp; linen swatches in person, or
            share your architectural floorplan with our Bengaluru and Hyderabad teams.
          </p>
        </div>
      </section>

      <section className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Studios list */}
          <div className="lg:col-span-5 space-y-5">
            {STUDIOS.map((studio) => (
              <div key={studio.name} className="p-6 rounded-2xl bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.06)] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-teak">{studio.city}</span>
                  <a
                    href={studio.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-stone hover:text-charcoal"
                  >
                    <span>Map</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <h2 className="font-editorial text-2xl text-charcoal">{studio.name}</h2>
                <div className="space-y-2 text-xs text-stone">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{studio.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-teak shrink-0" aria-hidden="true" />
                    <span>{studio.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teak shrink-0" aria-hidden="true" />
                    <span>{studio.hours}</span>
                  </p>
                </div>
              </div>
            ))}

            <div className="p-5 rounded-2xl bg-linen/70 border border-hairline text-xs text-stone flex items-start gap-3">
              <Mail className="w-4 h-4 text-teak shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-charcoal">Studio Desk Email (Illustrative)</p>
                <p className="mt-0.5">concierge@nfiatelier.example · Verify official contact details before production.</p>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div id="enquiry" className="lg:col-span-7 rounded-2xl bg-alabaster border border-hairline shadow-[0_8px_28px_-12px_rgba(20,19,17,0.08)] p-6 sm:p-10 scroll-mt-24">
            <div className="space-y-2 mb-6 pb-6 border-b border-hairline">
              <p className="eyebrow text-teak">Direct Studio Enquiry</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
                Share Your Requirements
              </h2>
              <p className="text-sm text-stone">
                Book a private studio appointment or request bespoke dimension pricing.
              </p>
            </div>

            <ConsultationForm sourcePage="/contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
