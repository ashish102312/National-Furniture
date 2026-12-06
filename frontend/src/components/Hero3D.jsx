import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Hero3D() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section className="relative isolate overflow-hidden -mt-16 pt-16 bg-linen border-b border-line">
      {!videoReady && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 skeleton-shimmer"
        />
      )}
      <video
        src={`${import.meta.env.BASE_URL}hero-bg.mp4`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-500 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/40 to-black/20"
        aria-hidden="true"
      />
      <div className="wrap flex min-h-[calc(100svh-6.5rem)] items-center py-10 lg:py-6">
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
        </div>
      </div>
    </section>
  );
}
