import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';
  const titleColor = dark ? 'text-white' : 'text-[#123B70]';
  const descColor = dark ? 'text-white/80' : 'text-[#273444]';
  const eyebrowColor = dark ? 'text-[#F07832]' : 'text-[#F07832]';

  return (
    <Reveal variant="fade-up" className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-[clamp(1.65rem,4vw,2.25rem)] leading-tight font-bold tracking-tight ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
