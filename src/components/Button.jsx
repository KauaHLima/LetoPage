import { useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const VARIANTS = {
  primary:
    'bg-leto-blue-dark text-white border border-transparent shadow-sm hover:bg-leto-navy active:scale-[0.99]',
  secondary:
    'bg-white text-leto-navy border-2 border-leto-navy/30 hover:border-leto-blue-dark hover:text-leto-blue-dark hover:bg-leto-surface active:scale-[0.99]',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  onClick,
  style,
  ...props
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);
  const rippleIdRef = useRef(0);

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    const maxShift = 4;
    setOffset({
      x: Math.max(-maxShift, Math.min(maxShift, relX * 0.12)),
      y: Math.max(-maxShift, Math.min(maxShift, relY * 0.16)),
    });
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion) return;
    setOffset({ x: 0, y: 0 });
  };

  const handleClick = (event) => {
    if (!prefersReducedMotion) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
      const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
      const diameter = Math.max(rect.width, rect.height);
      const id = ++rippleIdRef.current;

      setRipples((prev) => [...prev, { id, x, y, diameter }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    }

    if (onClick) onClick(event);
  };

  const baseClasses =
    'relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leto-blue disabled:cursor-not-allowed disabled:opacity-60';

  const classes = `${baseClasses} ${VARIANTS[variant] ?? VARIANTS.primary} ${
    SIZES[size] ?? SIZES.md
  } ${className}`.trim();

  const magneticStyle = prefersReducedMotion
    ? style
    : {
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, color 200ms ease'
            : 'transform 100ms ease-out, background-color 200ms ease, border-color 200ms ease, color 200ms ease',
        ...style,
      };

  const rippleColor = variant === 'primary' ? 'bg-white/35' : 'bg-leto-blue/20';

  const content = (
    <>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className={`animate-btn-ripple pointer-events-none absolute rounded-full ${rippleColor}`}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.diameter,
            height: ripple.diameter,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={magneticStyle}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={magneticStyle}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}
