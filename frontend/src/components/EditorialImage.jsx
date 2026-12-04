import { useState } from 'react';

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

export default function EditorialImage({
  src,
  alt,
  className = '',
  eager = false,
  objectPosition = 'center',
}) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = !src || failed ? FALLBACK_SVG : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt || 'National Furniture & Interiors showcase'}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`object-cover w-full h-full ${className}`}
    />
  );
}
