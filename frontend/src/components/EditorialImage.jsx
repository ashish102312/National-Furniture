import { useEffect, useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="none">
      <rect width="800" height="600" fill="#EAE3D5"/>
      <rect x="40" y="40" width="720" height="520" fill="none" stroke="#C5BCA9" stroke-width="1.5"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#57524A">National Furniture &amp; Interiors</text>
      <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="13" letter-spacing="3" fill="#8C6239">ATELIER SHOWCASE</text>
    </svg>`
  );

const WIDTHS = [480, 800, 1200];

function buildLocalSources(src, baseUrl) {
  if (!src || typeof src !== 'string') return null;
  const clean = src.startsWith(baseUrl) ? src.slice(baseUrl.length - 1) : src;

  if (clean === '/logo.jpg') {
    return {
      avif: `${baseUrl}optimized/logo-96.avif 96w`,
      webp: `${baseUrl}optimized/logo-96.webp 96w`,
    };
  }

  if (clean === '/studio-bg.jpg') {
    return {
      avif: WIDTHS.map((w) => `${baseUrl}optimized/studio-bg-${w}.avif ${w}w`).join(', '),
      webp: WIDTHS.map((w) => `${baseUrl}optimized/studio-bg-${w}.webp ${w}w`).join(', '),
    };
  }

  const sofaMatch = clean.match(/^\/sofas\/(sofa-\d+)\.jpg$/);
  if (sofaMatch) {
    const name = sofaMatch[1];
    return {
      avif: WIDTHS.map((w) => `${baseUrl}optimized/sofas/${name}-${w}.avif ${w}w`).join(', '),
      webp: WIDTHS.map((w) => `${baseUrl}optimized/sofas/${name}-${w}.webp ${w}w`).join(', '),
    };
  }

  return null;
}

function buildUnsplashSrcSet(src) {
  if (!src || !src.includes('images.unsplash.com/')) return undefined;
  try {
    const url = new URL(src);
    return WIDTHS.map((w) => {
      url.searchParams.set('w', String(w));
      url.searchParams.set('auto', 'format');
      return `${url.toString()} ${w}w`;
    }).join(', ');
  } catch {
    return undefined;
  }
}

export default function EditorialImage({
  src,
  alt,
  className = '',
  eager = false,
  fetchPriority,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  width,
  height,
  objectFit = 'cover',
  objectPosition = 'center',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const resolvedSrc = !src || failed ? FALLBACK_SVG : src;
  const baseUrl = import.meta.env.BASE_URL || '/';
  const localSources = !failed ? buildLocalSources(src, baseUrl) : null;
  const unsplashSrcSet = !failed && !localSources ? buildUnsplashSrcSet(src) : undefined;

  const imgElement = (
    <img
      src={resolvedSrc}
      srcSet={unsplashSrcSet}
      sizes={unsplashSrcSet ? sizes : undefined}
      alt={alt !== undefined ? alt : 'National Furniture & Interiors showcase'}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setFailed(true)}
      style={{ objectFit, objectPosition }}
      className={`w-full h-full ${className}`}
    />
  );

  if (localSources) {
    return (
      <picture className="block w-full h-full">
        <source type="image/avif" srcSet={localSources.avif} sizes={sizes} />
        <source type="image/webp" srcSet={localSources.webp} sizes={sizes} />
        {imgElement}
      </picture>
    );
  }

  return imgElement;
}
