import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function IntroLoader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState(prefersReducedMotion ? 'done' : 'show');

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('done');
      return undefined;
    }

    // Duração rápida (~460ms, <= 800ms) sem bloquear a pintura do Hero
    const fadeTimer = setTimeout(() => setPhase('fade'), 300);
    const doneTimer = setTimeout(() => setPhase('done'), 480);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Carregando LETO"
      className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-200 ${
        phase === 'fade' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="relative flex items-center gap-3">
          <span className="font-heading text-4xl font-extrabold tracking-tight text-leto-navy sm:text-5xl">
            LETO
          </span>
          <span className="relative flex h-3.5 w-3.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leto-teal opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-leto-teal" />
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-4 h-1 w-28 overflow-hidden rounded-full bg-slate-100"
        >
          <div className="h-full w-full origin-left animate-pulse rounded-full bg-gradient-to-r from-leto-blue to-leto-teal" />
        </div>
      </div>
    </div>
  );
}
