export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  id,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        className={`mb-4 h-1 w-12 rounded-full bg-leto-teal ${isCentered ? 'mx-auto' : ''}`}
      />
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-leto-blue-dark">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-heading text-3xl font-extrabold tracking-tight text-leto-navy sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-leto-body sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
