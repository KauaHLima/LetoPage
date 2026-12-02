import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { BedDouble, Bell, ClipboardCheck, Navigation, SprayCan } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const STORAGE_KEY = 'leto_loader_visto';
const CX = 100;
const CY = 100;
const RADIUS = 74;

const ARCS = [
  { id: 'alta', color: '#0B4A8B', Icon: ClipboardCheck, startDeg: -90 },
  { id: 'alertas', color: '#1565C0', Icon: Bell, startDeg: -18 },
  { id: 'transporte', color: '#1E88E5', Icon: Navigation, startDeg: 54 },
  { id: 'limpeza', color: '#00B3B0', Icon: SprayCan, startDeg: 126 },
  { id: 'livre', color: '#00C896', Icon: BedDouble, startDeg: 198 },
];

// 5 partículas sutis em verde-água orbitando o anel durante o desenho
const ORBIT_PARTICLES = [
  { id: 'p1', angleDeg: -65, r: 91, size: 2.4, opacity: 0.42 },
  { id: 'p2', angleDeg: 12, r: 94, size: 1.9, opacity: 0.32 },
  { id: 'p3', angleDeg: 88, r: 90, size: 2.6, opacity: 0.38 },
  { id: 'p4', angleDeg: 162, r: 93, size: 2.0, opacity: 0.3 },
  { id: 'p5', angleDeg: 235, r: 91, size: 2.3, opacity: 0.36 },
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx, cy, r, startDeg, endDeg) {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArcFlag = endDeg - startDeg <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function readSeenFlag() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeSeenFlag() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignora caso sessionStorage esteja indisponível
  }
}

export default function LetoLoader({ onExitStart, onComplete }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isShortMode] = useState(() => readSeenFlag());
  const [isVisible, setIsVisible] = useState(true);
  const [showSkip, setShowSkip] = useState(false);
  const [phase, setPhase] = useState(prefersReducedMotion ? 'brand' : 'drawing');

  const exitStartedRef = useRef(false);
  const completedRef = useRef(false);

  const triggerExit = () => {
    if (!exitStartedRef.current) {
      exitStartedRef.current = true;
      setShowSkip(false);
      if (onExitStart) onExitStart();
    }
    setIsVisible(false);
  };

  const finishLoader = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    writeSeenFlag();
    if (onComplete) onComplete();
  };

  // Bloqueia o scroll do body enquanto o loader estiver ativo
  useEffect(() => {
    if (!isVisible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  // Coreografia controlada (teto absoluto <= 3,5s)
  useEffect(() => {
    const timers = [];

    if (prefersReducedMotion) {
      setPhase('brand');
      timers.push(setTimeout(triggerExit, 320));
      timers.push(setTimeout(finishLoader, 650));
      return () => timers.forEach(clearTimeout);
    }

    if (isShortMode) {
      timers.push(setTimeout(() => setPhase('collapse'), 360));
      timers.push(setTimeout(() => setPhase('brand'), 520));
      timers.push(setTimeout(triggerExit, 780));
      timers.push(setTimeout(finishLoader, 1180));
      return () => timers.forEach(clearTimeout);
    }

    // Primeira visita da sessão
    timers.push(setTimeout(() => setShowSkip(true), 600));
    timers.push(setTimeout(() => setPhase('pulse'), 1950));
    timers.push(setTimeout(() => setPhase('collapse'), 2150));
    timers.push(setTimeout(() => setPhase('brand'), 2420));
    timers.push(setTimeout(triggerExit, 2850));
    timers.push(setTimeout(finishLoader, 3480));

    return () => timers.forEach(clearTimeout);
  }, [isShortMode, prefersReducedMotion]);

  const isCollapsed = phase === 'collapse' || phase === 'brand';
  const arcDuration = isShortMode ? 0.12 : 0.38;
  const arcStepDelay = isShortMode ? 0.05 : 0.38;
  const ringRotateDuration = isShortMode ? 0.36 : 2.0;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={finishLoader}>
        {isVisible && (
          <motion.div
            key="leto-loader-overlay"
            role="status"
            aria-live="polite"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { clipPath: 'circle(150% at 50% 50%)', opacity: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }
                : {
                    clipPath: 'circle(0% at 50% 50%)',
                    opacity: 0.96,
                    transition: {
                      duration: isShortMode ? 0.32 : 0.48,
                      ease: [0.65, 0, 0.35, 1],
                    },
                  }
            }
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-white"
          >
            <span className="sr-only">Carregando LETO</span>

            {/* Círculos de gradiente suaves nos cantos */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full sm:h-[36rem] sm:w-[36rem]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(30, 136, 229, 0.08) 0%, rgba(0, 200, 150, 0.04) 48%, transparent 72%)',
                }}
              />
              <div
                className="absolute -bottom-36 -left-36 h-[26rem] w-[26rem] rounded-full sm:h-[34rem] sm:w-[34rem]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0, 200, 150, 0.08) 0%, rgba(30, 136, 229, 0.04) 48%, transparent 72%)',
                }}
              />
            </div>

            {/* Palco central */}
            <div className="relative z-10 flex flex-col items-center justify-center px-6">
              {!prefersReducedMotion && (
                <div className="relative flex h-[160px] w-[160px] items-center justify-center sm:h-[220px] sm:w-[220px]">
                  {/* Fundo com gradiente radial suave que "respira" (scale 1 → 1.05) atrás do anel */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-12 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(0, 200, 150, 0.12) 0%, rgba(30, 136, 229, 0.06) 45%, transparent 72%)',
                    }}
                  />

                  <motion.svg
                    viewBox="0 0 200 200"
                    fill="none"
                    aria-hidden="true"
                    className="relative z-10 h-full w-full overflow-visible"
                    animate={
                      phase === 'pulse'
                        ? {
                            scale: [1, 1.08, 1],
                            filter: [
                              'drop-shadow(0 0 0px rgba(0, 200, 150, 0))',
                              'drop-shadow(0 0 18px rgba(0, 200, 150, 0.65))',
                              'drop-shadow(0 0 4px rgba(0, 200, 150, 0.25))',
                            ],
                          }
                        : isCollapsed
                          ? { scale: 0.18, opacity: 0 }
                          : { scale: 1, opacity: 1 }
                    }
                    transition={
                      phase === 'pulse'
                        ? { duration: 0.32, ease: 'easeInOut' }
                        : isCollapsed
                          ? { duration: isShortMode ? 0.18 : 0.34, ease: [0.4, 0, 0.2, 1] }
                          : { duration: 0.2 }
                    }
                  >
                    {/* 5 partículas sutis em verde-água orbitando o anel durante o desenho */}
                    <motion.g
                      style={{ transformOrigin: '100px 100px' }}
                      initial={{ rotate: 0, opacity: 0 }}
                      animate={{ rotate: 72, opacity: isCollapsed ? 0 : 1 }}
                      transition={{
                        rotate: { duration: ringRotateDuration + 0.4, ease: 'linear' },
                        opacity: { duration: 0.3 },
                      }}
                    >
                      {ORBIT_PARTICLES.map((pt) => {
                        const pos = polarToCartesian(CX, CY, pt.r, pt.angleDeg);
                        return (
                          <circle
                            key={pt.id}
                            cx={pos.x}
                            cy={pos.y}
                            r={pt.size}
                            fill="#00C896"
                            fillOpacity={pt.opacity}
                          />
                        );
                      })}
                    </motion.g>

                    {/* Anel de 5 arcos girando suavemente durante o desenho */}
                    <motion.g
                      style={{ transformOrigin: '100px 100px' }}
                      initial={{ rotate: 0 }}
                      animate={{ rotate: 36 }}
                      transition={{ duration: ringRotateDuration, ease: 'easeInOut' }}
                    >
                      {ARCS.map((arc, index) => {
                        const Icon = arc.Icon;
                        const arcStart = arc.startDeg + 15;
                        const arcEnd = arc.startDeg + 57;
                        const pathD = describeArc(CX, CY, RADIUS, arcStart, arcEnd);
                        const nodePos = polarToCartesian(CX, CY, RADIUS, arc.startDeg);
                        const delay = index * arcStepDelay;

                        return (
                          <g key={arc.id}>
                            <motion.path
                              d={pathD}
                              stroke={arc.color}
                              strokeWidth="6"
                              strokeLinecap="round"
                              fill="none"
                              initial={{ pathLength: 0, opacity: 0.2 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{
                                pathLength: { duration: arcDuration, delay, ease: 'easeInOut' },
                                opacity: { duration: 0.1, delay },
                              }}
                            />

                            <motion.g
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                duration: isShortMode ? 0.14 : 0.32,
                                delay: delay + 0.02,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              style={{
                                transformOrigin: `${nodePos.x.toFixed(2)}px ${nodePos.y.toFixed(2)}px`,
                              }}
                            >
                              <circle
                                cx={nodePos.x}
                                cy={nodePos.y}
                                r="14"
                                fill="#FFFFFF"
                                stroke={arc.color}
                                strokeWidth="2.5"
                              />
                              <motion.g
                                initial={{ rotate: 0 }}
                                animate={{ rotate: -36 }}
                                transition={{ duration: ringRotateDuration, ease: 'easeInOut' }}
                                style={{
                                  transformOrigin: `${nodePos.x.toFixed(2)}px ${nodePos.y.toFixed(2)}px`,
                                }}
                              >
                                <g
                                  transform={`translate(${(nodePos.x - 7).toFixed(2)}, ${(nodePos.y - 7).toFixed(2)})`}
                                >
                                  <Icon
                                    width={14}
                                    height={14}
                                    stroke={arc.color}
                                    strokeWidth={2.2}
                                  />
                                </g>
                              </motion.g>
                            </motion.g>
                          </g>
                        );
                      })}
                    </motion.g>
                  </motion.svg>

                  {/* Ponto verde-água central */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={
                      phase === 'collapse'
                        ? { scale: 1.25, opacity: 1 }
                        : { scale: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="absolute z-10 h-4 w-4 rounded-full bg-leto-teal shadow-[0_0_20px_rgba(0,200,150,0.8)]"
                  />
                </div>
              )}

              {/* Marca LETO com layoutId compartilhado para deslizar até o Header */}
              <AnimatePresence>
                {phase === 'brand' && (
                  <motion.div
                    key="leto-loader-brand"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: prefersReducedMotion ? 0.25 : 0.32, ease: 'easeOut' }}
                    className={`${
                      prefersReducedMotion ? '' : 'absolute z-20'
                    } flex flex-col items-center text-center`}
                  >
                    <div
                      aria-hidden="true"
                      className="mb-3 h-1 w-10 rounded-full bg-leto-teal"
                    />
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'leto-brand-wordmark'}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block font-heading text-4xl font-extrabold tracking-[0.28em] text-leto-navy sm:text-5xl"
                    >
                      LETO
                    </motion.span>
                    <motion.p
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.26, delay: prefersReducedMotion ? 0 : 0.12 }}
                      className="mt-2.5 text-xs font-medium tracking-wide text-leto-body sm:text-sm"
                    >
                      Menos espera, mais cuidado.
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Botão discreto "Pular" após 0,6s */}
            <AnimatePresence>
              {showSkip && !prefersReducedMotion && (
                <motion.button
                  type="button"
                  onClick={triggerExit}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="fixed bottom-6 right-6 z-20 cursor-pointer rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-leto-body shadow-2xs transition-colors hover:border-leto-blue-dark hover:text-leto-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leto-blue"
                >
                  Pular
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
