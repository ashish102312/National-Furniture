export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  rightSlot = null,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? 'space-y-3' : 'space-y-3 max-w-2xl'}>
        {eyebrow && (
          <div className={`flex items-center gap-3 ${isCentered ? 'justify-center' : ''}`}>
            <span className={`w-6 h-px ${dark ? 'bg-brass/70' : 'bg-teak/70'}`} aria-hidden="true" />
            <p className={`eyebrow ${dark ? 'text-brass' : 'text-teak'}`}>{eyebrow}</p>
          </div>
        )}
        <h2 className={`font-display heading-section font-normal ${dark ? 'text-ivory' : 'text-charcoal'}`}>
          {title}
        </h2>
        {description && (
          <p className={`text-sm sm:text-[15px] leading-relaxed font-light ${dark ? 'text-ivory/75' : 'text-stone'}`}>
            {description}
          </p>
        )}
      </div>
      {rightSlot && !isCentered && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
