import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Navigation,
  Sparkles,
  Zap,
} from 'lucide-react';
import heroImage from '../assets/images/hero.webp';
import leitoLivreImage from '../assets/images/leito-livre.webp';
import limpezaImage from '../assets/images/limpeza.webp';
import solucaoImage from '../assets/images/solucao.webp';
import {
  BackgroundCircles,
  Container,
  Reveal,
  SectionTitle,
  StatusBadge,
} from '../components';
import { workflowContent } from '../data/workflow';

const ICON_MAP = {
  clipboard: ClipboardCheck,
  bell: BellRing,
  transport: Navigation,
  sparkles: Sparkles,
  check: CheckCircle2,
};

const IMAGE_MAP = {
  hero: heroImage,
  solucao: solucaoImage,
  limpeza: limpezaImage,
  leitoLivre: leitoLivreImage,
};

export default function WorkflowSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const totalSteps = workflowContent.steps.length;
  const activeStep = workflowContent.steps[activeIndex] ?? workflowContent.steps[0];
  const ActiveIcon = ICON_MAP[activeStep.icon] ?? CheckCircle2;
  const activeImage = IMAGE_MAP[activeStep.imageKey] ?? heroImage;
  const progressRatio = (activeIndex + 1) / totalSteps;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalSteps - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalSteps - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative overflow-hidden bg-leto-surface py-24 sm:py-32"
    >
      <BackgroundCircles variant="default" />

      <Container className="relative z-10">
        <Reveal>
          <SectionTitle
            id="como-funciona-title"
            eyebrow={workflowContent.eyebrow}
            title={workflowContent.title}
            subtitle="Selecione cada uma das cinco etapas abaixo para acompanhar o fluxo em tempo real — do registro da alta médica até o leito livre."
          />
        </Reveal>

        {/* ===== DESKTOP: INTERATIVO SEM SCROLL TRAVADO ===== */}
        <div className="mt-12 hidden grid-cols-12 items-center gap-10 lg:grid">
          {/* Esquerda: Lista das 5 etapas + barra vertical verde-água que se preenche */}
          <div className="relative col-span-6 pl-7">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2 top-4 w-1 rounded-full bg-slate-200/90"
            />
            <m.div
              aria-hidden="true"
              animate={{ scaleY: progressRatio }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
              }
              className="absolute bottom-4 left-2 top-4 w-1 origin-top rounded-full bg-gradient-to-b from-leto-blue via-leto-teal to-status-free"
            />

            <ol className="space-y-3">
              {workflowContent.steps.map((step, index) => {
                const Icon = ICON_MAP[step.icon] ?? CheckCircle2;
                const isActive = index === activeIndex;
                const isPast = index < activeIndex;

                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-leto-teal/70 bg-white shadow-soft'
                          : 'border-transparent bg-white/55 opacity-80 hover:border-slate-200 hover:bg-white hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-leto-navy text-leto-teal shadow-xs'
                            : isPast
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-leto-surface text-leto-navy'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-leto-teal font-heading text-[10px] font-extrabold text-leto-navy">
                          {step.number}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className={`font-heading text-xs font-extrabold uppercase tracking-[0.12em] ${
                              isActive ? 'text-leto-blue-dark' : 'text-leto-navy'
                            }`}
                          >
                            {step.title}
                          </h3>
                          {isActive && (
                            <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-leto-teal-dark">
                              Etapa {step.number}/05
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-sm leading-relaxed text-leto-body">
                          {step.description}
                        </p>

                        {isActive && (
                          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-leto-surface px-2.5 py-1.5 text-xs font-semibold text-leto-navy">
                            <Zap
                              className="h-3.5 w-3.5 shrink-0 text-leto-teal-dark"
                              aria-hidden="true"
                            />
                            <span>{step.eventText}</span>
                          </div>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Direita: Palco visual com cross-fade + controles Anterior/Próxima */}
          <div className="col-span-6">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-soft-hover">
              <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-leto-navy">
                <AnimatePresence mode="wait">
                  <m.img
                    key={activeStep.number}
                    src={activeImage}
                    alt={activeStep.imageAlt}
                    width={960}
                    height={744}
                    loading="lazy"
                    decoding="async"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-leto-navy/80 via-leto-navy/15 to-transparent"
                />

                {/* Selo superior: Etapa + StatusBadge */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-leto-navy/85 px-3.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-white">
                    <ActiveIcon className="h-4 w-4 text-leto-teal" aria-hidden="true" />
                    Etapa {activeStep.number} • {activeStep.title}
                  </span>
                  <StatusBadge status={activeStep.status} pulse />
                </div>

                {/* Mini cartão flutuante do evento disparado pelo sistema */}
                <div className="absolute bottom-5 left-5 right-5">
                  <AnimatePresence mode="wait">
                    <m.div
                      key={`evt-${activeStep.number}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                      className="rounded-2xl border border-white/75 bg-white/95 p-4 shadow-soft"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-leto-navy text-leto-teal"
                        >
                          <Zap className="h-4.5 w-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-heading text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-leto-blue-dark">
                            {activeStep.eventLabel}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-leto-navy">
                            {activeStep.eventText}
                          </p>
                        </div>
                      </div>
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Barra inferior de navegação entre etapas */}
              <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3.5">
                <span className="text-xs font-semibold text-slate-600">
                  Etapa {activeIndex + 1} de {totalSteps}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Etapa anterior"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-leto-navy transition-colors hover:border-leto-blue-dark hover:text-leto-blue-dark"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima etapa"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-leto-blue-dark px-3.5 text-xs font-semibold text-white transition-colors hover:bg-leto-navy"
                  >
                    <span>Próxima</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== MOBILE: LINHA DO TEMPO VERTICAL COM REVEAL ===== */}
        <div className="relative mt-10 pl-7 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2.5 top-4 w-0.5 rounded-full bg-gradient-to-b from-leto-blue via-leto-teal to-status-free"
          />

          <ol className="space-y-6">
            {workflowContent.steps.map((step, index) => {
              const Icon = ICON_MAP[step.icon] ?? CheckCircle2;
              const stepImage = IMAGE_MAP[step.imageKey] ?? heroImage;

              return (
                <li key={step.number} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-leto-teal shadow-xs"
                  />

                  <Reveal delay={index * 0.06}>
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 border-t-2 border-t-leto-teal bg-white shadow-soft">
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-leto-surface">
                        <img
                          src={stepImage}
                          alt={step.imageAlt}
                          loading="lazy"
                          decoding="async"
                          width={720}
                          height={405}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute right-3 top-3">
                          <StatusBadge status={step.status} />
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leto-surface text-leto-navy">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-heading text-[11px] font-extrabold text-leto-teal-dark">
                              ETAPA {step.number}
                            </p>
                            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-leto-blue-dark">
                              {step.title}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-leto-body">
                          {step.description}
                        </p>

                        <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-leto-surface p-3 text-xs font-semibold text-leto-navy">
                          <Zap
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leto-teal-dark"
                            aria-hidden="true"
                          />
                          <span>{step.eventText}</span>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
