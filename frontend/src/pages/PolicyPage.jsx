const POLICIES = {
  terms: {
    eyebrow: 'Legal & Storefront Terms',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: '1. Bespoke Craftsmanship & Lead Times',
        body: 'All solid-wood furniture is handcrafted to order in our Bengaluru and Hyderabad ateliers. Standard lead times are 4–6 weeks, while custom architectural commissions may require 6–8 weeks.',
      },
      {
        heading: '2. Pricing & Taxes',
        body: 'All listed prices are in Indian Rupees (INR) and inclusive of applicable GST unless specified otherwise for custom turnkey quotations.',
      },
      {
        heading: '3. Natural Timber Variations',
        body: 'Kiln-dried Nilambur teak, cane, and natural stone exhibit organic grain and tonal variations that make every piece unique.',
      },
    ],
  },
  refund: {
    eyebrow: 'Patron Assurance',
    title: 'Refund & Cancellation Policy',
    sections: [
      {
        heading: '1. Order Cancellations',
        body: 'Orders for studio-ready pieces may be cancelled within 24 hours of placement for a full refund. Custom-built pieces cannot be cancelled once timber cutting has commenced.',
      },
      {
        heading: '2. Transit Damage & Returns',
        body: 'In the rare event of transit damage, please notify our studio within 48 hours of delivery with photographs. We will repair, replace, or issue a full refund at no additional cost.',
      },
      {
        heading: '3. Refund Processing',
        body: 'Approved refunds are processed back to the original payment method within 5–7 business days.',
      },
    ],
  },
  shipping: {
    eyebrow: 'White-Glove Logistics',
    title: 'Shipping & Delivery Policy',
    sections: [
      {
        heading: '1. White-Glove In-Home Installation',
        body: 'Complimentary white-glove delivery and in-home assembly are included across Bengaluru, Hyderabad, Mumbai, and Delhi NCR.',
      },
      {
        heading: '2. Pan-India Dispatch',
        body: 'For other cities, pieces are crated in custom timber-framed packaging and dispatched via insured art-and-furniture carriers.',
      },
      {
        heading: '3. Delivery Scheduling',
        body: 'Our studio concierge coordinates a confirmed delivery window 48 hours prior to dispatch.',
      },
    ],
  },
};

export default function PolicyPage({ type = 'terms' }) {
  const policy = POLICIES[type] || POLICIES.terms;

  return (
    <div className="bg-ivory py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <header className="space-y-3 pb-6 border-b border-hairline">
          <p className="eyebrow text-teak">{policy.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl text-charcoal">{policy.title}</h1>
        </header>
        <div className="space-y-6">
          {policy.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-display text-xl text-charcoal">{sec.heading}</h2>
              <p className="text-sm text-charcoal/80 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
