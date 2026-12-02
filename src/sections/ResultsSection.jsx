import { useEffect, useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import { Info } from 'lucide-react';
import leitoLivreImage from '../assets/images/leito-livre.webp';
import pacienteImage from '../assets/images/paciente.webp';
import {
  BackgroundCircles,
  Card,
  Container,
  ParallaxImage,
  Reveal,
  RevealGroup,
  RevealItem,
  SectionTitle,
} from '../components';
import { resultsContent } from '../data/results';

/* Ícones SVG animados estilo Lottie-like (desativam com prefers-reduced-motion) */
function AnimatedHeartCareIcon({ reducedMotion }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-11 w-11"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#F5F9FC" />
      <m.circle
        cx="24"
        cy="24"
        r="16"
        stroke="#00C896"
        strokeWidth="1.5"
        strokeOpacity="0.35"
        animate={reducedMotion ? undefined : { scale: [0.92, 1.06, 0.92], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <m.path
        d="M24 33.5C24 33.5 14 27.4 14 20.4C14 17.3 16.4 15 19.3 15C21.2 15 22.9 16 24 17.5C25.1 16 26.8 15 28.7 15C31.6 15 34 17.3 34 20.4C34 27.4 24 33.5 24 33.5Z"
        stroke="#0B4A8B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#E0F2FE"
        animate={reducedMotion ? undefined : { scale: [1, 1.07, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

function AnimatedSyncFlowIcon({ reducedMotion }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-11 w-11"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#F5F9FC" />
      <path
        d="M15 24H33"
        stroke="#CBD5E1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <circle cx="15" cy="24" r="4" fill="#1565C0" />
      <circle cx="33" cy="24" r="4" fill="#00C896" />
      <m.circle
        cx="15"
        cy="24"
        r="2.5"
        fill="#00C896"
        animate={reducedMotion ? undefined : { cx: [15, 33, 15] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path
        d="M24 14V18M24 30V34"
        stroke="#0B4A8B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

function AnimatedCapacityBarsIcon({ reducedMotion }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-11 w-11"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#F5F9FC" />
      <m.rect
        x="13"
        y="25"
        width="5"
        height="11"
        rx="2.5"
        fill="#1565C0"
        animate={reducedMotion ? undefined : { scaleY: [0.85, 1.1, 0.85] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '15.5px 36px' }}
      />
      <m.rect
        x="21.5"
        y="19"
        width="5"
        height="17"
        rx="2.5"
        fill="#1E88E5"
        animate={reducedMotion ? undefined : { scaleY: [0.9, 1.08, 0.9] }}
        transition={{ duration: 2.4, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '24px 36px' }}
      />
      <m.rect
        x="30"
        y="13"
        width="5"
        height="23"
        rx="2.5"
        fill="#00C896"
        animate={reducedMotion ? undefined : { scaleY: [0.92, 1.06, 0.92] }}
        transition={{ duration: 2.4, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32.5px 36px' }}
      />
    </svg>
  );
}

export default function ResultsSection() {
  const prefersReducedMotion = useReducedMotion();
  const metricRef = useRef(null);
  const isInView = useInView(metricRef, { once: true, amount: 0.35 });
  const target = resultsContent.highlightMetric.targetValue;
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return undefined;
    }
    if (!isInView) return undefined;

    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, target]);

  // Cálculo do anel de progresso SVG (40% da circunferência)
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - target / 100);

  const [cardWait, cardEfficiency, cardExperience, cardResources] = resultsContent.cards;

  return (
    <section
      id="resultados"
      aria-labelledby="resultados-title"
      className="relative overflow-hidden bg-leto-surface py-24 sm:py-32"
    >
      <BackgroundCircles variant="default" />

      <Container className="relative z-10">
        <Reveal>
          <SectionTitle
            id="resultados-title"
            eyebrow={resultsContent.eyebrow}
            title={resultsContent.title}
            subtitle={resultsContent.subtitle}
            align="center"
          />
        </Reveal>

        {/* Bento Grid Editorial (cards de tamanhos variados com tilt 3D e brilho no hover) */}
        <RevealGroup
          stagger={0.1}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Card 1 (Grande destaque): Anel de progresso SVG + "até 40%" + nota meta projetada */}
          <RevealItem className="lg:col-span-5">
            <Card accent="teal" className="h-full p-7 sm:p-8">
              <div
                ref={metricRef}
                className="flex h-full flex-col items-center justify-between text-center"
              >
                <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 font-heading text-xs font-extrabold uppercase tracking-wider text-leto-teal-dark">
                  Meta de Eficiência
                </span>

                {/* Anel de progresso SVG + contagem animada */}
                <div className="relative my-6 flex h-44 w-44 items-center justify-center">
                  <svg
                    viewBox="0 0 160 160"
                    className="h-full w-full -rotate-90"
                    role="img"
                    aria-label="Anel de progresso indicando meta projetada de até 40% de redução no tempo de giro de leitos"
                  >
                    <defs>
                      <linearGradient id="leto-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#1565C0" />
                        <stop offset="100%" stopColor="#00C896" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="12"
                    />
                    <m.circle
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke="url(#leto-ring-grad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{
                        strokeDashoffset: prefersReducedMotion ? targetOffset : circumference,
                      }}
                      animate={
                        isInView || prefersReducedMotion
                          ? { strokeDashoffset: targetOffset }
                          : { strokeDashoffset: circumference }
                      }
                      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-leto-blue-dark">
                      {resultsContent.highlightMetric.prefix}
                    </span>
                    <span className="font-heading text-4xl font-extrabold tabular-nums tracking-tight text-leto-navy sm:text-5xl">
                      {count}
                      {resultsContent.highlightMetric.suffix}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-extrabold text-leto-navy">
                    {cardWait.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-leto-body">
                    {cardWait.description}
                  </p>

                  <p className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-leto-surface px-3.5 py-1.5 text-xs font-semibold text-slate-600">
                    <Info className="h-3.5 w-3.5 shrink-0 text-leto-blue-dark" aria-hidden="true" />
                    <span>{resultsContent.highlightMetric.disclaimer}</span>
                  </p>
                </div>
              </div>
            </Card>
          </RevealItem>

          {/* Card 2 (Editorial largo): Experiência do Paciente + paciente.webp */}
          <RevealItem className="lg:col-span-7">
            <Card accent="navy" className="h-full p-0!">
              <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                  <div>
                    <AnimatedHeartCareIcon reducedMotion={prefersReducedMotion} />
                    <h3 className="mt-4 font-heading text-xl font-extrabold text-leto-navy">
                      {cardExperience.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-leto-body">
                      {cardExperience.description}
                    </p>
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-leto-teal-dark">
                    Menos espera na recepção e emergência
                  </p>
                </div>

                <div className="sm:col-span-6">
                  <ParallaxImage
                    src={pacienteImage}
                    alt="Paciente e familiar sendo acolhidos com tranquilidade em ambiente hospitalar moderno"
                    width={720}
                    height={540}
                    offset={24}
                    className="h-56 w-full sm:h-full"
                  />
                </div>
              </div>
            </Card>
          </RevealItem>

          {/* Card 3 (Médio): Eficiência Operacional com ícone animado */}
          <RevealItem className="lg:col-span-5">
            <Card accent="blue" className="h-full p-6 sm:p-7">
              <AnimatedSyncFlowIcon reducedMotion={prefersReducedMotion} />
              <h3 className="mt-4 font-heading text-xl font-extrabold text-leto-navy">
                {cardEfficiency.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-leto-body">
                {cardEfficiency.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-leto-surface px-3 py-1 text-xs font-semibold text-leto-navy">
                  Enfermagem
                </span>
                <span className="rounded-full bg-leto-surface px-3 py-1 text-xs font-semibold text-leto-navy">
                  Hotelaria
                </span>
                <span className="rounded-full bg-leto-surface px-3 py-1 text-xs font-semibold text-leto-navy">
                  Transporte
                </span>
                <span className="rounded-full bg-leto-surface px-3 py-1 text-xs font-semibold text-leto-navy">
                  NIR
                </span>
              </div>
            </Card>
          </RevealItem>

          {/* Card 4 (Editorial largo): Otimização de Recursos + leito-livre.webp */}
          <RevealItem className="lg:col-span-7">
            <Card accent="free" className="h-full p-0!">
              <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                <div className="order-2 sm:order-1 sm:col-span-6">
                  <ParallaxImage
                    src={leitoLivreImage}
                    alt="Quarto hospitalar higienizado e preparado para receber o próximo paciente"
                    width={720}
                    height={540}
                    offset={24}
                    className="h-56 w-full sm:h-full"
                  />
                </div>

                <div className="order-1 flex flex-col justify-between p-6 sm:order-2 sm:col-span-6 sm:p-7">
                  <div>
                    <AnimatedCapacityBarsIcon reducedMotion={prefersReducedMotion} />
                    <h3 className="mt-4 font-heading text-xl font-extrabold text-leto-navy">
                      {cardResources.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-leto-body">
                      {cardResources.description}
                    </p>
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-leto-blue-dark">
                    Mais giro sobre a capacidade instalada
                  </p>
                </div>
              </div>
            </Card>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
