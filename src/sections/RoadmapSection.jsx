import { m, useReducedMotion } from 'framer-motion';
import { Clock, Flag, Rocket, Target } from 'lucide-react';
import {
  BackgroundCircles,
  Card,
  Container,
  Reveal,
  RevealGroup,
  RevealItem,
  SectionTitle,
} from '../components';
import { roadmapContent } from '../data/roadmap';

function AnimatedCheck({ delay = 0, accent = 'teal', reducedMotion = false }) {
  const strokeColor = accent === 'teal' ? '#00C896' : '#1E88E5';
  const bgClass = accent === 'teal' ? 'bg-emerald-50' : 'bg-blue-50';

  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${bgClass}`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <m.path
          d="M5 12.5L10 17.5L19 7.5"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.45, delay, ease: 'easeOut' }
          }
        />
      </svg>
    </span>
  );
}

export default function RoadmapSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-title"
      className="relative overflow-hidden bg-leto-bg py-24 sm:py-32"
    >
      <BackgroundCircles variant="subtle" />

      <Container className="relative z-10">
        <Reveal>
          <SectionTitle
            id="roadmap-title"
            eyebrow={roadmapContent.eyebrow}
            title={roadmapContent.title}
            subtitle={roadmapContent.subtitle}
            align="center"
          />
        </Reveal>

        {/* Linha do tempo horizontal com marcos animados e linha que se desenha ao rolar */}
        <div
          aria-label="Marcos do cronograma"
          className="mx-auto mt-14 max-w-4xl"
        >
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
            {/* Trilho base */}
            <div
              aria-hidden="true"
              className="hidden sm:block sm:absolute sm:inset-x-10 sm:top-5 sm:h-1 sm:rounded-full sm:bg-slate-200"
            />
            {/* Linha colorida que se desenha ao rolar */}
            <m.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.15, ease: [0.22, 1, 0.36, 1] }
              }
              className="hidden sm:block sm:absolute sm:inset-x-10 sm:top-5 sm:h-1 sm:origin-left sm:rounded-full sm:bg-gradient-to-r sm:from-leto-teal sm:via-leto-blue sm:to-leto-navy"
            />

            {roadmapContent.milestones.map((milestone, index) => {
              const isMvp = index === 1;
              const isFinal = index === 2;

              return (
                <m.div
                  key={milestone.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.85, y: 10 }
                  }
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: index * 0.35, ease: 'easeOut' }
                  }
                  className="relative z-10 flex items-center gap-3.5 sm:flex-col sm:gap-2.5 sm:text-center"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-white shadow-soft ${
                      isFinal
                        ? 'border-leto-navy text-leto-navy'
                        : isMvp
                          ? 'border-leto-teal text-leto-teal-dark ring-4 ring-leto-teal/15'
                          : 'border-leto-blue text-leto-blue-dark'
                    }`}
                  >
                    {isFinal ? (
                      <Flag className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : isMvp ? (
                      <Rocket className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-leto-blue-dark">
                      {milestone.label}
                    </p>
                    <p className="text-sm font-semibold text-leto-navy">{milestone.title}</p>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>

        {/* Duas fases lado a lado com checklist que marca itens em sequência */}
        <RevealGroup
          stagger={0.14}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {roadmapContent.phases.map((phase, phaseIdx) => (
            <RevealItem key={phase.id} className="h-full">
              <Card accent={phase.accent} className="h-full p-7 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-heading text-xs font-extrabold tracking-wider ${
                        phase.accent === 'teal'
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-blue-50 text-blue-800'
                      }`}
                    >
                      {phase.badge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-leto-surface px-3 py-1 text-xs font-bold text-leto-navy">
                      <Clock className="h-3.5 w-3.5 text-leto-blue-dark" aria-hidden="true" />
                      {phase.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-leto-navy">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-leto-body">{phase.summary}</p>

                  <ul className="mt-6 space-y-3.5 border-t border-slate-100 pt-5">
                    {phase.items.map((item, itemIdx) => (
                      <m.li
                        key={item}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.35,
                                delay: phaseIdx * 0.25 + itemIdx * 0.14,
                                ease: 'easeOut',
                              }
                        }
                        className="flex items-start gap-3 text-sm leading-relaxed text-leto-body sm:text-base"
                      >
                        <AnimatedCheck
                          accent={phase.accent}
                          delay={phaseIdx * 0.25 + itemIdx * 0.14 + 0.12}
                          reducedMotion={prefersReducedMotion}
                        />
                        <span>{item}</span>
                      </m.li>
                    ))}
                  </ul>
                </div>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Nota de foco na dor principal */}
        <Reveal
          delay={0.12}
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-leto-blue/20 bg-white p-5 shadow-soft sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leto-surface text-leto-blue-dark">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-sm leading-relaxed text-leto-body sm:text-base">
              <strong className="font-semibold text-leto-navy">Prioridade estratégica: </strong>
              {roadmapContent.scopeNote}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
