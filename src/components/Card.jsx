import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const ACCENT_BORDERS = {
  teal: 'border-t-leto-teal',
  blue: 'border-t-leto-blue',
  navy: 'border-t-leto-navy',
  free: 'border-t-status-free',
  occupied: 'border-t-status-occupied',
  cleaning: 'border-t-status-cleaning',
};

export default function Card({
  children,
  accent = 'teal',
  hover = true,
  className = '',
  as: Component = 'div',
  style,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, visible: false });

  const enableInteractiveHover = hover && !prefersReducedMotion;
  const accentClass = ACCENT_BORDERS[accent] ?? ACCENT_BORDERS.teal;

  const handleMouseMove = (event) => {
    if (!enableInteractiveHover) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const maxTilt = 4;
    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - relY) * (maxTilt * 2);

    setTilt({ rotateX, rotateY });
    setGlow({ x: relX * 100, y: relY * 100, visible: true });
  };

  const handleMouseLeave = () => {
    if (!enableInteractiveHover) return;
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlow((prev) => ({ ...prev, visible: false }));
  };

  const interactiveStyle = enableInteractiveHover
    ? {
        transform: `perspective(900px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(${glow.visible ? '-4px' : '0px'})`,
        transition: glow.visible
          ? 'transform 120ms ease-out, box-shadow 220ms ease'
          : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease',
        ...style,
      }
    : style;

  return (
    <Component
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={interactiveStyle}
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 border-t-2 ${accentClass} bg-white p-6 shadow-soft ${
        hover ? 'hover:shadow-soft-hover' : ''
      } ${className}`.trim()}
      {...props}
    >
      {enableInteractiveHover && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glow.visible ? 1 : 0,
            background: `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, rgba(30, 136, 229, 0.11), rgba(0, 200, 150, 0.06) 45%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </Component>
  );
}
