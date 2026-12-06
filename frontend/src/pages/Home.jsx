import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  BadgePercent,
  Hammer,
  Check,
  MapPin,
  Calendar,
  Compass,
  Layers,
  Award,
} from 'lucide-react';
import { api } from '../services/api';
import Hero3D from '../components/Hero3D';
import EditorialImage from '../components/EditorialImage';
import SectionHeading from '../components/SectionHeading';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import CategoryCardSkeleton from '../components/skeletons/CategoryCardSkeleton';
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton';
import { SkeletonRegion } from '../components/skeletons/SkeletonBlock';
import TestimonialCard from '../components/TestimonialCard';
import ConsultationForm from '../components/ConsultationForm';
import NewsletterForm from '../components/NewsletterForm';

const TRUST_POINTS = [
  { icon: ShieldCheck, label: '10-Year Structural Warranty*' },
  { icon: Truck, label: 'Free White-Glove In-Home Setup' },
  { icon: BadgePercent, label: '0% No-Cost EMI Available*' },
  { icon: Hammer, label: 'Direct Master Atelier Value' },
];

const CRAFTSMANSHIP_POINTS = [
  {
    title: 'Seasoned Kiln-Dried Teak — moisture-regulated to 8–10%',
    description:
      'Slow solar and steam conditioning stabilizes every timber plank against monsoon humidity and dry summer shifts.',
  },
  {
    title: 'Interlocking Mortise & Tenon',
    description:
      'Precision-cut wood-to-wood joinery reinforced with wedged tenons eliminates wobble without exposed metal brackets.',
  },
  {
    title: 'Full-Grain Italian Leather',
    description:
      'Breathable vegetable-tanned aniline hides selected for supple comfort and a rich patina that deepens with age.',
  },
];

const ARCHITECTURE_STEPS = [
  {
    step: '01',
    title: 'Consultation & Site Audit',
    description:
      'Floorplan review, sun-path mapping, and architectural measurements conducted on-site or virtually.',
  },
  {
    step: '02',
    title: '3D Photorealistic Design',
    description:
      'Material palettes, custom millwork elevations, lighting layouts, and spatial walkthroughs before fabrication.',
  },
  {
    step: '03',
    title: '45-Day Handover',
    description:
      'Coordinated atelier manufacturing, site finishing, and white-glove installation aligned to schedule.',
  },
];

const STUDIO_LOCATIONS = ['Indiranagar', 'Whitefield', 'HSR Layout'];

const DEMO_PATRON_STORIES = [
  {
    name: 'Vikram & Anjali Menon',
    area: 'Sadashivanagar, Bengaluru',
    product: 'Indiranagar Modular Sofa & Hampi Dining Table',
    rating: 5,
    badgeLabel: 'Demo Patron Story',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    quote:
      'The 3D spatial walk-through let us refine our living-dining proportions before a single plank was cut. The teak grain continuity across our eight-seater table still draws every guest’s attention.',
  },
  {
    name: 'Dr. Siddharth Rao',
    area: 'Jubilee Hills, Hyderabad',
    product: 'Jubilee Executive Desk & Banjara Bookcase',
    rating: 5,
    badgeLabel: 'Demo Patron Story',
    image:
      'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1000&q=80',
    quote:
      'From custom cable routing in the white-oak desk to the quiet brass hardware on our library shelving, the atelier handled every detail with measured precision.',
  },
  {
    name: 'Kavya & Rohan Hegde',
    area: 'Indiranagar, Bengaluru',
    product: 'Turnkey Villa Suite & Coorg Platform Bed',
    rating: 5,
    badgeLabel: 'Demo Patron Story',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80',
    quote:
      'We wanted calm, tactile materials rather than glossy excess. Their linen upholstery and hand-rubbed teak transformed our residence into a grounded sanctuary.',
  },
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');
  const [featuredError, setFeaturedError] = useState('');
  const [selectedStudio, setSelectedStudio] = useState('Indiranagar');
  const consultationRef = useRef(null);

  useEffect(() => {
    let active = true;

    api
      .getCategories()
      .then((catRes) => {
        if (!active) return;
        setCategories(catRes.data || []);
        setCategoriesError('');
      })
      .catch((err) => {
        if (!active) return;
        setCategoriesError(err.message || 'Could not load room categories.');
      })
      .finally(() => {
        if (active) setLoadingCategories(false);
      });

    api
      .getFeaturedProducts(6)
      .then((prodRes) => {
        if (!active) return;
        setFeaturedProducts(prodRes.data || []);
        setFeaturedError('');
      })
      .catch((err) => {
        if (!active) return;
        setFeaturedError(err.message || 'Could not load featured pieces.');
      })
      .finally(() => {
        if (active) setLoadingFeatured(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handlePickSlot = (studioName) => {
    if (studioName) setSelectedStudio(studioName);
    consultationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* 3. INTERACTIVE 3D WORKSHOP HERO */}
      <Hero3D />

      {/* Trust / Value Strip */}
      <section className="border-b border-line bg-paper">
        <div className="wrap py-6">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-3 text-sm text-ink">
                  <div className="w-9 h-9 rounded-xl border border-line bg-ivory flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-teak" aria-hidden="true" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[11px] text-mute">
            *Indicative studio privileges and warranty terms subject to formal commissioning agreement.
          </p>
        </div>
      </section>

      {/* 4. EXPLORE BY ROOM */}
      <section className="py-16 lg:py-24 bg-alabaster border-b border-hairline">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Curated Spatial Suites"
            title="Explore by Room"
            description="Six architectural room disciplines crafted to harmonize scale, daylight, and everyday tactility."
            rightSlot={
              <Link
                to="/furniture"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-charcoal border-b border-charcoal pb-1 hover:text-teak hover:border-teak transition-colors"
              >
                <span>View All Categories</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            }
          />

          {categoriesError && (
            <div className="mt-8 p-5 border border-red-700/30 bg-red-50 text-sm text-red-900">
              {categoriesError}
            </div>
          )}

          {loadingCategories ? (
            <SkeletonRegion
              label="Loading room categories"
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {Array.from({ length: 6 }).map((_, idx) => (
                <CategoryCardSkeleton key={idx} />
              ))}
            </SkeletonRegion>
          ) : (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.slice(0, 6).map((cat) => (
                <CategoryCard key={cat._id} category={cat} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. CURATOR'S SIGNATURE PIECES */}
      <section className="py-16 lg:py-24 bg-ivory border-b border-hairline">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Curator's Signature Pieces"
            title="Heirloom Silhouettes in Solid Timber & Hide"
            description="Crafted from seasoned teak, white oak, and top-grain Italian leather in small studio batches (illustrative demo catalogue)."
            rightSlot={
              <Link
                to="/furniture"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-charcoal/80 text-xs uppercase tracking-[0.16em] font-medium text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
              >
                <span>Shop Full Collection (90+ Pieces)</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            }
          />

          {featuredError && (
            <div className="mt-8 p-5 border border-red-700/30 bg-red-50 text-sm text-red-900">
              {featuredError}
            </div>
          )}

          {loadingFeatured ? (
            <SkeletonRegion
              label="Loading featured signature pieces"
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </SkeletonRegion>
          ) : (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. CRAFTSMANSHIP / WORKSHOP FEATURE */}
      <section className="py-16 lg:py-24 bg-charcoal text-ivory">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-espresso">
                <EditorialImage
                  src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1400&q=80"
                  alt="Master joinery craftsmanship and seasoned teak timber grain in workshop"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-charcoal/85 backdrop-blur-sm border border-white/15 text-[10.5px] uppercase tracking-[0.18em] text-brass">
                  Atelier Workshop Feature
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-white/10 bg-white/[0.03]">
                  <p className="font-editorial text-3xl text-brass">8–10%</p>
                  <p className="text-xs text-ivory/75 mt-1">
                    Kiln-dried moisture equilibrium for seasonal stability
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-white/10 bg-white/[0.03]">
                  <p className="font-editorial text-3xl text-brass">25+ Yrs</p>
                  <p className="text-xs text-ivory/75 mt-1">
                    Master joinery heritage across South India
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-brass/70" aria-hidden="true" />
                <p className="eyebrow text-brass">The NFI Atelier</p>
              </div>
              <h2 className="font-display heading-section font-normal text-ivory">
                Built by Hand. <em className="italic text-brass">Preserved for Generations.</em>
              </h2>
              <p className="text-sm sm:text-[15px] text-ivory/75 leading-relaxed font-light">
                Every dining slab, credenza, and lounge frame begins with responsibly sourced
                solid timber and hand-finished joinery inside our dedicated workshop—balancing
                centuries-old carpentry discipline with architectural restraint.
              </p>

              <div className="space-y-4 pt-2">
                {CRAFTSMANSHIP_POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="p-4 rounded-xl border border-white/15 bg-white/[0.03] flex items-start gap-3.5"
                  >
                    <Check className="w-4 h-4 text-brass shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-ivory">{point.title}</h3>
                      <p className="text-xs text-ivory/70 mt-1 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/furniture?search=Teak"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brass text-charcoal text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-ivory transition-colors"
                >
                  <span>Explore Handcrafted Teak</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERIOR ARCHITECTURE SERVICES */}
      <section className="py-16 lg:py-24 bg-linen/70 border-b border-hairline">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Turnkey Design & Build"
                title="Complete Interior Architecture"
                description="From bare-shell apartments and courtyard villas to executive commercial suites, our architects deliver cohesive spatial design, custom millwork, and curated furnishings under one roof."
              />

              <div className="space-y-4 pt-2">
                {ARCHITECTURE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-5 rounded-xl bg-alabaster border border-hairline shadow-[0_4px_18px_-8px_rgba(20,19,17,0.06)] flex items-start gap-4"
                  >
                    <span className="font-editorial text-3xl text-teak leading-none shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-charcoal">
                        {item.title}
                      </h3>
                      <p className="text-sm text-stone mt-1 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/design-services"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-charcoal border-b border-charcoal pb-1 hover:text-teak hover:border-teak transition-colors"
                >
                  <span>Explore Interior Architecture Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/5] rounded-2xl bg-ivory border border-hairline shadow-[0_12px_32px_-12px_rgba(20,19,17,0.12)] overflow-hidden relative">
                <EditorialImage
                  src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80"
                  alt="Completed architectural residence interior designed with warm timber and daylight"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-ivory/95 backdrop-blur-md border border-hairline p-4 flex items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <Compass className="w-5 h-5 text-teak shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                        End-to-End Execution
                      </p>
                      <p className="text-xs text-stone">
                        Spatial audit · 3D visualization · Millwork · Installation
                      </p>
                    </div>
                  </div>
                  <Layers className="w-5 h-5 text-muted shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FEATURED PROJECT / TESTIMONIAL + 9. CONSULTATION ENQUIRY FORM */}
      <section
        id="consultation"
        ref={consultationRef}
        className="py-16 lg:py-24 bg-ivory border-b border-hairline scroll-mt-24"
      >
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* 8. Featured Project / Studio Visit Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.08)] overflow-hidden">
                <div className="aspect-[16/10] bg-linen relative">
                  <EditorialImage
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                    alt="Turnkey Villa Project in Bengaluru courtyard residence"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-charcoal/90 backdrop-blur-sm text-ivory text-[10px] uppercase tracking-[0.18em]">
                    Turnkey Villa Project · Bengaluru
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <p className="text-sm text-charcoal/90 leading-relaxed italic">
                    “Our Whitefield villa required bespoke solid-teak architectural partitions and
                    custom-depth linen seating. Their spatial breakdown kept both design clarity and
                    execution timelines completely transparent.”
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-teak font-semibold">
                    Illustrative Project Case Study · Bengaluru
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-linen/60 border border-hairline space-y-4">
                <p className="eyebrow text-teak">Experience Studios</p>
                <h3 className="font-editorial text-2xl text-charcoal">
                  Visit Our Bengaluru Studios
                </h3>
                <p className="text-sm text-stone leading-relaxed">
                  Select a studio to preview timber finishes, Belgian linen swatches, and review
                  your floorplan with an interior architect.
                </p>

                <div className="flex flex-wrap gap-2">
                  {STUDIO_LOCATIONS.map((studio) => {
                    const active = selectedStudio === studio;
                    return (
                      <button
                        key={studio}
                        type="button"
                        onClick={() => setSelectedStudio(studio)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-[0.12em] border transition-colors ${
                          active
                            ? 'bg-charcoal text-ivory border-charcoal'
                            : 'bg-alabaster text-charcoal border-hairline hover:border-charcoal'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
                        <span>{studio}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handlePickSlot(selectedStudio)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-teak hover:text-charcoal transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Pick Date &amp; Slot for {selectedStudio}</span>
                </button>
              </div>
            </div>

            {/* 9. Consultation Enquiry Form Column */}
            <div className="lg:col-span-7 rounded-2xl bg-alabaster border border-hairline shadow-[0_8px_30px_-12px_rgba(20,19,17,0.09)] p-6 sm:p-8 lg:p-10">
              <div className="space-y-3 mb-6 pb-6 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-px bg-teak/70" aria-hidden="true" />
                  <p className="eyebrow text-teak">Private Design Advisory</p>
                </div>
                <h2 className="font-display heading-section font-normal text-charcoal">
                  Book Your Complimentary Design Consultation
                </h2>
                <p className="text-sm text-stone leading-relaxed">
                  Includes a guided spatial review, 3D spatial estimation discussion, and an
                  indicative itemized cost breakdown tailored to your floorplan.
                </p>
              </div>

              <ConsultationForm sourcePage="/" defaultStudio={selectedStudio} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. SOCIAL PROOF / CUSTOMER HOMES */}
      <section className="py-16 lg:py-24 bg-alabaster border-b border-hairline">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Patron Residences (Illustrative Demo Stories)"
            title="Homes Shaped by Quiet Craftsmanship"
            description="Reference patron rating format: 4.8 / 5 (360+ Verified Patrons — illustrative reference copy; sample stories shown below for showcase)."
            rightSlot={
              <div className="px-4 py-3 rounded-xl border border-hairline bg-ivory shadow-xs flex items-center gap-3">
                <Award className="w-5 h-5 text-teak shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-charcoal">4.8 / 5 Reference Rating</p>
                  <p className="text-[11px] text-muted">360+ Verified Patrons (Demo Copy)</p>
                </div>
              </div>
            }
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_PATRON_STORIES.map((story) => (
              <TestimonialCard key={story.name} story={story} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER / PATRON CIRCLE */}
      <section className="py-16 lg:py-20 bg-linen">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-2xl bg-ivory border border-hairline shadow-[0_8px_30px_-12px_rgba(20,19,17,0.08)] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-teak/70" aria-hidden="true" />
                <p className="eyebrow text-teak">The NFI Patron Circle</p>
              </div>
              <h2 className="font-display heading-section font-normal text-charcoal">
                Unlock 10% Off Your First <em className="italic text-teak-dark">Bespoke Piece</em>
              </h2>
              <p className="text-sm text-stone leading-relaxed max-w-lg">
                Receive seasonal timber editions, architectural lookbooks, and studio preview
                invitations. Validated subscriber code <span className="font-semibold text-charcoal">NFI10</span>{' '}
                applies subject to atelier offer terms.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
