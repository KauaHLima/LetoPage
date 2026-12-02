import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BellRing,
  ChevronDown,
  LayoutDashboard,
  MessagesSquare,
} from 'lucide-react';
import {
  BackgroundCircles,
  Container,
  DevicesMockup,
  Reveal,
  SectionTitle,
} from '../components';
import { solutionContent } from '../data/solution';

const ICON_MAP = {
  bell: BellRing,
  activity: Activity,
  dashboard: LayoutDashboard,
  messages: MessagesSquare,
};

export default function SolutionSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(solutionContent.highlights[0].id);

  return (
    <section
      id="solucao"
      aria-labelledby="solucao-title"
      className="relative overflow-hidden bg-leto-bg py-24 sm:py-32"
    >
      <BackgroundCircles variant="subtle" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Esquerda: Texto + 4 funcionalidades em accordion interativo */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionTitle
                id="solucao-title"
                eyebrow={solutionContent.eyebrow}
                title={solutionContent.title}
                subtitle={solutionContent.description}
              />
            </Reveal>

            <Reveal delay={0.1} className="mt-8 space-y-3">
              {solutionContent.highlights.map((item) => {
                const Icon = ICON_MAP[item.icon] ?? Activity;
                const isOpen = activeId === item.id;
                const panelId = `solucao-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                      isOpen
                        ? 'border-leto-teal/70 border-l-4 border-l-leto-teal bg-white shadow-soft'
                        : 'border-slate-200/80 bg-leto-surface/60 hover:border-leto-blue/40 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isOpen
                              ? 'bg-leto-blue-dark text-white'
                              : 'bg-white text-leto-blue-dark shadow-2xs'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-heading text-sm font-extrabold text-leto-navy sm:text-base">
                          {item.title}
                        </span>
                      </span>

                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-leto-navy transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-leto-teal-dark' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={panelId}
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 pl-[4.75rem]">
                            <p className="text-sm leading-relaxed text-leto-body">
                              {item.description}
                            </p>
                            <p className="mt-2 text-xs font-semibold text-leto-teal-dark">
                              {item.mockupHint}
                            </p>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </Reveal>
          </div>

          {/* Direita: solucao.webp + Mockup interativo de celular e tablet */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <DevicesMockup activeFeature={activeId} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
