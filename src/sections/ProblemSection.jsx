import { useEffect, useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  CalendarX2,
  Clock,
  HeartPulse,
  Navigation,
  PhoneOff,
  Pill,
  Sparkles,
  TrendingDown,
  Users,
} from 'lucide-react';
import problemaImage from '../assets/images/problema.webp';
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
import { problemContent } from '../data/problem';

const WAIT_ICONS = {
  navigation: Navigation,
  sparkles: Sparkles,
  pill: Pill,
};

const CONSEQUENCE_ICONS = {
  users: Users,
  calendar: CalendarX2,
  activity: HeartPulse,
  trendingDown: TrendingDown,
};

function formatMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

function GhostBedStopwatch({ reducedMotion }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [minutes, setMinutes] = useState(reducedMotion ? 180 : 0);
  const [reachedHours, setReachedHours] = useState(Boolean(reducedMotion));

  useEffect(() => {
    if (reducedMotion) {
      setMinutes(180);
      setReachedHours(true);
      return undefined;
    }
    if (!isInView) return undefined;

    let frameId;
    const duration = 2800;
    const startTime = performance.now();
    const targetMinutes = 180; // sobe de 00:00 até 03:00 e então exibe "horas"

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      setMinutes(Math.round(eased * targetMinutes));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setReachedHours(true);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, reducedMotion]);

  return (
    <div
      ref={ref}
      aria-label="Cronômetro ilustrativo do tempo parado de um leito fantasma"
      className="absolute bottom-4 left-4 right-4 z-20 rounded-2xl border border-white/25 bg-leto-navy/90 p-4 text-white shadow-soft-hover backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:min-w-[270px] sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-red-200">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-red-400 motion-safe:animate-pulse"
          />
          Leito Fantasma
        </span>
        <Clock className="h-4 w-4 text-leto-teal" aria-hidden="true" />
      </div>

      <div className="mt-3 flex items-baseline gap-2.5">
        <span className="font-heading text-3xl font-extrabold tabular-nums tracking-tight text-white sm:text-4xl">
          {reachedHours ? 'Horas' : formatMinutes(minutes)}
        </span>
        <span className="text-xs font-medium text-slate-200">
          {reachedHours ? 'indisponível pós-alta' : 'aguardando giro...'}
        </span>
      </div>

      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-gradient-to-r from-status-cleaning to-red-400 transition-all duration-300 motion-reduce:transition-none"
          style={{ width: `${Math.min((minutes / 180) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}

export default function ProblemSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="problema"
      aria-labelledby="problema-title"
      className="relative overflow-hidden bg-leto-surface py-24 sm:py-32"
    >
      <BackgroundCircles variant="topLeftBottomRight" />

      <Container className="relative z-10">
        {/* Layout assimétrico: imagem grande (7 cols) + 3 esperas animadas (5 cols) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Esquerda: Imagem grande com parallax + cronômetro animado sobreposto */}
          <Reveal className="lg:col-span-6 xl:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-soft-hover">
              <ParallaxImage
                src={problemaImage}
                alt="Quarto hospitalar vago após alta médica aguardando higienização e liberação"
                width={1000}
                height={780}
                offset={40}
                className="aspect-[4/3.3] w-full sm:aspect-[4/3.1]"
              />
              {/* Gradiente inferior sutil para garantir contraste do cronômetro */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-leto-navy/65 via-leto-navy/10 to-transparent"
              />
              <GhostBedStopwatch reducedMotion={prefersReducedMotion} />
            </div>
          </Reveal>

          {/* Direita: Título + 3 esperas que acendem em sequência ao rolar */}
          <div className="lg:col-span-6 xl:col-span-5">
            <Reveal>
              <SectionTitle
                id="problema-title"
                eyebrow={problemContent.eyebrow}
                title={problemContent.title}
                subtitle={problemContent.intro}
              />
            </Reveal>

            <div className="mt-7 space-y-4">
              {problemContent.waitStages.map((stage, index) => {
                const Icon = WAIT_ICONS[stage.icon] ?? Clock;

                return (
                  <m.div
                    key={stage.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0.35, y: 14, scale: 0.98 }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.5,
                            delay: index * 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft sm:p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leto-surface text-leto-blue-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-heading text-sm font-extrabold text-leto-navy sm:text-base">
                            {stage.title}
                          </h3>
                          <span className="rounded-full bg-leto-surface px-2.5 py-0.5 text-[11px] font-bold text-leto-blue-dark">
                            {stage.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-leto-body sm:text-sm">
                          {stage.detail}
                        </p>

                        {/* Barra de progresso que enche lentamente em sequência */}
                        <div
                          aria-hidden="true"
                          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
                        >
                          <m.div
                            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.45 }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : {
                                    duration: 1.4,
                                    delay: 0.15 + index * 0.35,
                                    ease: 'easeOut',
                                  }
                            }
                            className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${stage.barColor}`}
                          />
                        </div>
                      </div>
                    </div>
                  </m.div>
                );
              })}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-leto-body shadow-2xs">
                <PhoneOff className="h-3.5 w-3.5 text-leto-navy" aria-hidden="true" />
                <span>Comunicação manual: telefone, rádio e papel</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Frase de destaque em tipografia grande */}
        <Reveal className="mx-auto mt-16 max-w-4xl rounded-3xl border border-slate-200/80 bg-white px-6 py-10 text-center shadow-soft sm:mt-20 sm:px-12 sm:py-12">
          <p
            className="font-heading font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
          >
            <span className="text-leto-navy">{problemContent.pullQuoteLine1}</span>{' '}
            <span className="text-leto-blue-dark">{problemContent.pullQuoteLine2}</span>
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-leto-body sm:text-base">
            {problemContent.manualNote}
          </p>
        </Reveal>

        {/* Faixa de 4 consequências com contador/ícone entrando com stagger */}
        <div className="mt-16 sm:mt-20">
          <Reveal>
            <h3 className="font-heading text-center text-xl font-extrabold text-leto-navy sm:text-2xl">
              {problemContent.consequencesTitle}
            </h3>
          </Reveal>

          <RevealGroup
            stagger={0.1}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {problemContent.consequences.map((item) => {
              const Icon = CONSEQUENCE_ICONS[item.icon] ?? AlertTriangle;

              return (
                <RevealItem key={item.id} className="h-full">
                  <Card accent={item.accent} className="h-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-leto-surface text-leto-blue-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-2xl font-extrabold text-slate-200">
                        {item.number}
                      </span>
                    </div>
                    <h4 className="mt-4 font-heading text-lg font-extrabold text-leto-navy">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-leto-body">
                      {item.description}
                    </p>
                  </Card>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
