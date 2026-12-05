import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';

const Scene = lazy(() => import('./WorkshopScene.jsx'));

const STAGES = [
  'Solid Teak Plinth',
  'Mortise & Tenon Frame',
  'Belgian Linen Cushioning',
  'Accent Pillows & Brass',
  'Architectural Lighting',
  'Ready for Your Residence',
];
const STARTS = [0, 4, 8, 12, 16, 20];

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Hero3D() {
  const box = useRef(null);
  const paused = useRef(false);
  const jump = useRef(null);
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gl, setGl] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setGl(hasWebGL());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const h = (e) => setReduced(e.matches);
    mq.addEventListener?.('change', h);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    if (box.current) io.observe(box.current);
    const vis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => {
      io.disconnect();
      mq.removeEventListener?.('change', h);
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);

  const toggle = () => {
    paused.current = !paused.current;
    setIsPaused(paused.current);
  };

  return (
    <section className="relative isolate overflow-hidden -mt-16 pt-16 bg-[radial-gradient(ellipse_at_70%_40%,#FBF3E3_0%,#F0E3CC_55%,#E4D2B3_100%)] border-b border-line">
      <video
        src={`${import.meta.env.BASE_URL}hero-bg.mp4`}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/40 to-black/20"
        aria-hidden="true"
      />
      <div className="wrap grid min-h-[calc(100svh-6.5rem)] items-center gap-6 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-6">
        <div className="relative z-10 max-w-xl">
          <h1 className="h-xl text-white drop-shadow-sm">
            Crafted for Comfort. Designed for Life.
          </h1>

          <p className="mt-5 max-w-md text-lg text-white/90 leading-relaxed drop-shadow-sm">
            Handcrafted luxury furniture in seasoned teak, white oak and Italian leather, built by
            master craftsmen and made to be lived in for generations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/furniture" className="btn-dark">
              Explore Collection
            </Link>
            <Link to="/our-story" className="btn-line">
              Discover Our Craftsmanship
            </Link>
          </div>

          <p className="mt-8 text-sm text-white/85" aria-live="polite">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-brass align-middle" />
            Now: <span className="font-medium text-white">{STAGES[stage]}</span>
          </p>
        </div>

        <div ref={box} className="relative h-[260px] sm:h-[300px] lg:h-[340px] w-full max-w-[440px] lg:absolute lg:right-4 lg:bottom-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] bottom-[4%] h-[18%] rounded-[50%] bg-[#5A3720]/25 blur-2xl"
          />
          {gl ? (
            <Suspense
              fallback={
                <div
                  className="absolute inset-0 grid place-items-center text-sm text-mute"
                  role="status"
                >
                  Setting up the workshop…
                </div>
              }
            >
              <Scene
                reduced={reduced}
                paused={paused}
                jump={jump}
                visible={visible}
                onStage={(s) => setStage(s)}
              />
            </Suspense>
          ) : (
            <div className="absolute inset-0 grid place-items-center p-6 text-center text-mute">
              3D view is not supported on this device. Browse the collection to see our furniture.
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2 px-3 pb-2 sm:justify-between">
            <ol
              className="flex flex-wrap gap-1.5 rounded-none bg-paper/75 backdrop-blur-sm border border-line/80 px-3 py-2"
              aria-label="Build steps"
            >
              {STAGES.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => {
                      jump.current = STARTS[i];
                      setStage(i);
                    }}
                    aria-label={`Jump to step ${i + 1}: ${s}`}
                    aria-current={i === stage}
                    className={`h-1.5 rounded-full transition-all ${
                      i === stage ? 'w-10 bg-teak' : 'w-5 bg-ink/25 hover:bg-ink/50'
                    }`}
                  />
                </li>
              ))}
            </ol>
            {!reduced && (
              <button
                type="button"
                onClick={toggle}
                className="flex w-36 items-center justify-center gap-1.5 rounded-none bg-paper/80 backdrop-blur-sm border border-line px-3.5 py-1.5 text-xs text-mute hover:text-ink transition-all origin-center"
                aria-pressed={isPaused}
              >
                {isPaused ? <Play size={13} /> : <Pause size={13} />}
                <span>{isPaused ? 'Play animation' : 'Pause animation'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
