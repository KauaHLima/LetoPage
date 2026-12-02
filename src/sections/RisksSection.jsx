import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Cable,
  CloudOff,
  RotateCw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  BackgroundCircles,
  Button,
  Container,
  Reveal,
  RevealGroup,
  RevealItem,
  SectionTitle,
} from '../components';
import { risksContent } from '../data/risks';

const ICON_MAP = {
  cloud: CloudOff,
  users: Users,
  cable: Cable,
  shield: ShieldCheck,
};

const RISK_SUMMARY = {
  'RISCO 01': 'Instabilidade de rede ou indisponibilidade de servidor em horários críticos.',
  'RISCO 02': 'Resistência natural da equipe assistencial ou operacional a novas ferramentas.',
  'RISCO 03': 'Inconsistências na troca de dados com prontuários eletrônicos e ERPs legados.',
  'RISCO 04': 'Exposição indevida de dados assistenciais ou ausência de rastreabilidade.',
};

function RiskFlipCard({ item, isFlipped, onToggle, reducedMotion }) {
  const RiskIcon = ICON_MAP[item.icon] ?? AlertTriangle;
  const riskSummary = RISK_SUMMARY[item.code] ?? '';

  // Modo simplificado sem rotação 3D para prefers-reduced-motion
  if (reducedMotion) {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        className="group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200/80 border-t-2 border-t-leto-blue bg-leto-surface p-6 text-left shadow-soft transition-colors hover:border-leto-blue sm:p-7"
      >
        {!isFlipped ? (
          <>
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-heading text-xs font-extrabold tracking-wider text-leto-blue-dark shadow-2xs">
                  <AlertTriangle className="h-3.5 w-3.5 text-status-cleaning" aria-hidden="true" />
                  {item.code}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-leto-navy shadow-2xs">
                  <RiskIcon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-extrabold text-leto-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-leto-body">{riskSummary}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-leto-blue-dark">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              Clique para ver a mitigação
            </span>
          </>
        ) : (
          <div className="flex h-full flex-col justify-between rounded-r-xl border-l-4 border-l-leto-teal bg-white p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-leto-teal-dark">
                  <ShieldCheck className="h-4 w-4 text-leto-teal-dark" aria-hidden="true" />
                  MITIGAÇÃO • {item.code}
                </span>
              </div>
              <h3 className="mt-3 font-heading text-lg font-extrabold text-leto-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-leto-body">{item.mitigation}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-leto-blue-dark">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              Voltar ao risco
            </span>
          </div>
        )}
      </button>
    );
  }

  return (
    <div style={{ perspective: '1200px' }} className="h-full min-h-[265px]">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leto-blue"
      >
        {/* FRENTE: Risco */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 border-t-2 border-t-leto-blue bg-leto-surface p-6 shadow-soft transition-shadow duration-200 hover:shadow-soft-hover sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-heading text-xs font-extrabold tracking-wider text-leto-blue-dark shadow-2xs">
                <AlertTriangle className="h-3.5 w-3.5 text-status-cleaning" aria-hidden="true" />
                {item.code}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-leto-navy shadow-2xs">
                <RiskIcon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <h3 className="mt-5 font-heading text-xl font-extrabold text-leto-navy">
              {item.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-leto-body">{riskSummary}</p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-leto-blue-dark">
              <ShieldCheck className="h-4 w-4 text-leto-teal-dark" aria-hidden="true" />
              Ver mitigação
            </span>
            <RotateCw className="h-4 w-4 text-slate-500" aria-hidden="true" />
          </div>
        </div>

        {/* VERSO: Mitigação com barra lateral verde-água */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 flex h-full flex-col justify-between rounded-2xl border border-leto-teal/40 border-l-4 border-l-leto-teal bg-white p-6 shadow-soft-hover sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 font-heading text-xs font-extrabold uppercase tracking-[0.12em] text-leto-teal-dark">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                MITIGAÇÃO • {item.code}
              </span>
            </div>

            <h3 className="mt-4 font-heading text-lg font-extrabold text-leto-navy">
              {item.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-leto-body sm:text-base">
              {item.mitigation}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-leto-blue-dark">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              Voltar ao risco
            </span>
            <span className="text-[11px] font-semibold text-leto-teal-dark">
              Salvaguarda ativa
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function RisksSection() {
  const prefersReducedMotion = useReducedMotion();
  const [flippedMap, setFlippedMap] = useState({});

  const allFlipped = risksContent.items.every((item) => flippedMap[item.code]);

  const handleToggleOne = (code) => {
    setFlippedMap((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  const handleToggleAll = () => {
    const nextState = !allFlipped;
    const updated = {};
    risksContent.items.forEach((item) => {
      updated[item.code] = nextState;
    });
    setFlippedMap(updated);
  };

  return (
    <section
      id="riscos"
      aria-labelledby="riscos-title"
      className="relative overflow-hidden bg-leto-bg py-24 sm:py-32"
    >
      <BackgroundCircles variant="default" />

      <Container className="relative z-10">
        <Reveal className="flex flex-col items-center text-center">
          <SectionTitle
            id="riscos-title"
            eyebrow={risksContent.eyebrow}
            title={risksContent.title}
            subtitle={risksContent.subtitle}
            align="center"
          />

          <div className="mt-6">
            <Button type="button" variant="secondary" size="sm" onClick={handleToggleAll}>
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              {allFlipped ? 'Mostrar todos os riscos' : 'Revelar todas as mitigações'}
            </Button>
          </div>
        </Reveal>

        {/* Grade 2x2 de cards com flip 3D */}
        <RevealGroup
          stagger={0.09}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {risksContent.items.map((item) => (
            <RevealItem key={item.code} className="h-full">
              <RiskFlipCard
                item={item}
                isFlipped={Boolean(flippedMap[item.code])}
                onToggle={() => handleToggleOne(item.code)}
                reducedMotion={prefersReducedMotion}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
