import { useMemo, useState } from 'react';
import {
  Briefcase,
  UtensilsCrossed,
  Building2,
  Store,
  Home,
  Layers,
  Sparkles,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';

const RESIDENTIAL_SPACES = [
  { id: '2bhk', label: '2 BHK Apartment', sub: 'Living, Kitchen, 2 Bedrooms', sqft: 1150, icon: Home },
  { id: '3bhk', label: '3 BHK Residence', sub: 'Living, Dining, Kitchen, 3 Suites', sqft: 1750, icon: Home },
  { id: '4bhk', label: '4 BHK / Penthouse', sub: 'Foyer, Lounge, Study, 4 Suites', sqft: 2600, icon: Building2 },
  { id: 'villa', label: 'Independent Villa', sub: 'Courtyard, Double-Height Living', sqft: 3800, icon: Sparkles },
];

const COMMERCIAL_SPACES = [
  { id: 'office', label: 'Corporate Office', sub: 'Workstations, Boardrooms, Pods', sqft: 3200, icon: Briefcase },
  { id: 'restaurant', label: 'Restaurant & Café', sub: 'Bars, Booths, Commercial Kitchen', sqft: 1800, icon: UtensilsCrossed },
  { id: 'hotel', label: 'Boutique Hotel', sub: 'Guest Suites, Lobby, Lounge', sqft: 4500, icon: Building2 },
  { id: 'retail', label: 'Retail Shop / Showroom', sub: 'Casework, Display, VIP Trial', sqft: 1400, icon: Store },
];

const GRADES = {
  residential: [
    {
      id: 'standard',
      label: 'Standard Residential Turnkey',
      desc: 'BWP marine ply millwork, laminate/veneer finishes, modular wardrobes, and warm LED lighting.',
      rate: 1650,
    },
    {
      id: 'luxury',
      label: 'Flagship Luxury Architecture',
      desc: 'Solid Burma teak joinery, Italian marble inlays, Belgian linen upholstery, and smart scene lighting.',
      rate: 2450,
    },
  ],
  commercial: [
    {
      id: 'standard',
      label: 'Standard Commercial Turnkey',
      desc: 'Modular workstations, standard commercial flooring, LED lighting, basic acoustic wall panels.',
      rate: 1350,
    },
    {
      id: 'luxury',
      label: 'Flagship Luxury Architecture',
      desc: 'Italian marble, acoustic double glazing, custom solid teak bar/reception, IoT scene lighting.',
      rate: 2100,
    },
  ],
};

function toLakhs(amount) {
  return (amount / 100000).toFixed(2);
}

export default function CostEstimator({ onBookWithQuote }) {
  const [mode, setMode] = useState('commercial');
  const [spaceId, setSpaceId] = useState('office');
  const [gradeId, setGradeId] = useState('luxury');

  const spaces = mode === 'residential' ? RESIDENTIAL_SPACES : COMMERCIAL_SPACES;
  const grades = GRADES[mode];
  const selectedSpace = spaces.find((s) => s.id === spaceId) || spaces[0];
  const selectedGrade = grades.find((g) => g.id === gradeId) || grades[0];

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setSpaceId(nextMode === 'residential' ? '3bhk' : 'office');
  };

  const estimate = useMemo(() => {
    const base = selectedSpace.sqft * selectedGrade.rate;
    const min = Math.round(base * 0.92);
    const max = Math.round(base * 1.08);
    const joinery = Math.round(max * 0.324);
    const mep = Math.round(max * 0.231);
    const partitions = Math.round(max * 0.204);
    const lighting = Math.round(max * 0.167);
    return { min, max, joinery, mep, partitions, lighting };
  }, [selectedSpace, selectedGrade]);

  const quoteSummary = `${selectedSpace.label} · ${selectedGrade.label} (Approx. ${selectedSpace.sqft} sq.ft): ₹${toLakhs(estimate.min)} Lakhs – ₹${toLakhs(estimate.max)} Lakhs`;
  const whatsappUrl = `https://wa.me/919663628302?text=${encodeURIComponent(
    `Hello National Furniture & Interiors, I generated a Bengaluru Turnkey Cost Estimate:\n${quoteSummary}\nPlease share a site survey slot.`
  )}`;

  return (
    <section id="cost-estimator" className="py-16 lg:py-24 bg-ivory border-b border-line scroll-mt-24">
      <div className="wrap">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brass/40 bg-paper text-[11px] font-semibold uppercase tracking-[0.2em] text-teak">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bengaluru Turnkey Cost Estimator</span>
          </span>
          <h2 className="font-display heading-section text-ink">
            Calculate Residential &amp; Commercial Project Costs
          </h2>
          <p className="text-sm sm:text-base text-mute leading-relaxed">
            Transparent Bengaluru pricing for luxury homes, restaurants, boutique hotels, corporate
            workspaces, and retail showrooms.
          </p>

          <div className="inline-flex p-1.5 rounded-full bg-linen border border-line mt-2">
            <button
              type="button"
              onClick={() => handleModeSwitch('residential')}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-colors ${
                mode === 'residential' ? 'bg-ink text-paper' : 'text-ink hover:text-teak'
              }`}
            >
              Residential Interiors (BHK &amp; Villas)
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('commercial')}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-colors ${
                mode === 'commercial' ? 'bg-ink text-paper' : 'text-ink hover:text-teak'
              }`}
            >
              Commercial &amp; Hospitality (Offices, F&amp;B, Hotels)
            </button>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-line bg-paper shadow-[0_14px_40px_-14px_rgba(38,35,31,0.14)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-8">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-teak" aria-hidden="true" />
                  <span>Step 1: Select Space Type</span>
                </p>
                <span className="text-xs text-mute">Approx. {selectedSpace.sqft} sq.ft</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {spaces.map((sp) => {
                  const Icon = sp.icon;
                  const active = selectedSpace.id === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSpaceId(sp.id)}
                      className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                        active
                          ? 'bg-ink text-paper border-ink shadow-sm'
                          : 'bg-ivory/70 text-ink border-line hover:border-ink/40'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          active ? 'bg-white/10 text-brass' : 'bg-paper border border-line text-teak'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{sp.label}</p>
                        <p className={`text-[11px] mt-0.5 ${active ? 'text-paper/75' : 'text-mute'}`}>
                          {sp.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink flex items-center gap-2 mb-4">
                <Layers className="w-4 h-4 text-teak" aria-hidden="true" />
                <span>Step 2: Fit-Out Grade</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {grades.map((gr) => {
                  const active = selectedGrade.id === gr.id;
                  return (
                    <button
                      key={gr.id}
                      type="button"
                      onClick={() => setGradeId(gr.id)}
                      className={`p-4 rounded-xl border text-left flex flex-col justify-between gap-3 transition-all ${
                        active
                          ? 'border-teak bg-ivory shadow-sm'
                          : 'border-line bg-paper hover:border-ink/40'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-ink">{gr.label}</p>
                        <p className="text-xs text-mute mt-1 leading-relaxed">{gr.desc}</p>
                      </div>
                      <p className="text-xs font-semibold text-teak tabular-price">
                        ₹{gr.rate.toLocaleString('en-IN')}/sq.ft
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Dark Summary */}
          <div className="lg:col-span-5 bg-ink text-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-brass font-semibold">
                    Estimated Budget Ballpark
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-paper mt-1">
                    {selectedSpace.label} · {selectedGrade.id === 'luxury' ? 'Luxury Architecture' : 'Standard Turnkey'}
                  </h3>
                </div>
                <span className="px-2.5 py-1 border border-white/20 text-[11px] text-paper/85 shrink-0">
                  35-Day Delivery
                </span>
              </div>

              <div className="pt-4 border-t border-white/15">
                <p className="font-display text-3xl sm:text-4xl text-paper tabular-price">
                  ₹{toLakhs(estimate.min)} Lakhs – ₹{toLakhs(estimate.max)} Lakhs
                </p>
                <p className="text-[11px] text-paper/65 mt-2">
                  *All-inclusive indicative estimate including architectural drawings, project
                  management, and site handover.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-paper/60">
                  Approx. Scope Allocation
                </p>
                {[
                  ['Custom Joinery, Desking & Casework', estimate.joinery, 'w-[70%]'],
                  ['MEP, HVAC & Fire Safety', estimate.mep, 'w-[50%]'],
                  ['Acoustic Partitions & Flooring', estimate.partitions, 'w-[44%]'],
                  ['Architectural Lighting & Smart Controls', estimate.lighting, 'w-[36%]'],
                ].map(([label, val, widthClass]) => (
                  <div key={label} className="space-y-1 text-xs">
                    <div className="flex justify-between text-paper/90">
                      <span>{label}</span>
                      <span className="tabular-price">₹{toLakhs(val)} Lakhs</span>
                    </div>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-brass ${widthClass}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/15">
              <div className="flex flex-wrap gap-4 text-[11px] text-paper/80">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brass" /> 10-Yr BWP Warranty
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brass" /> On-Time Handover
                </span>
              </div>

              <button
                type="button"
                onClick={() => onBookWithQuote?.(quoteSummary)}
                className="w-full py-3.5 px-5 rounded-lg bg-brass text-ink text-xs font-semibold uppercase tracking-[0.14em] hover:bg-paper transition-colors flex items-center justify-center gap-2"
              >
                <span>Book Free Site Survey With This Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-lg border border-white/20 text-paper/90 text-xs font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-sage" />
                <span>WhatsApp Quote to Principal Architect</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
