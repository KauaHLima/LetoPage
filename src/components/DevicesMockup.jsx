import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  BellRing,
  CheckCircle2,
  MessagesSquare,
  Smartphone,
  Tablet,
} from 'lucide-react';
import solucaoImage from '../assets/images/solucao.webp';
import { solutionContent } from '../data/solution';
import ParallaxImage from './ParallaxImage';
import StatusBadge from './StatusBadge';

const NEXT_STATUS = {
  OCUPADO: 'HIGIENIZAÇÃO',
  HIGIENIZAÇÃO: 'LIVRE',
  LIVRE: 'OCUPADO',
};

export default function DevicesMockup({ activeFeature = 'gatilho', className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const [beds, setBeds] = useState(solutionContent.initialBeds);
  const [pushVisible, setPushVisible] = useState(true);

  // Loop suave de troca de status dos leitos
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const order = [3, 1, 2, 0, 4];
    let step = 0;

    const interval = setInterval(() => {
      const idxToUpdate = order[step % order.length];
      step += 1;
      setBeds((prev) =>
        prev.map((bed, idx) =>
          idx === idxToUpdate ? { ...bed, status: NEXT_STATUS[bed.status] } : bed
        )
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  // Notificação push que desliza para dentro periodicamente ("Alta registrada: Leito 304")
  useEffect(() => {
    if (activeFeature === 'gatilho' || prefersReducedMotion) {
      setPushVisible(true);
      return undefined;
    }

    setPushVisible(true);
    const interval = setInterval(() => {
      setPushVisible((prev) => !prev);
    }, 3600);

    return () => clearInterval(interval);
  }, [activeFeature, prefersReducedMotion]);

  const counts = beds.reduce(
    (acc, bed) => {
      acc[bed.status] = (acc[bed.status] || 0) + 1;
      return acc;
    },
    { LIVRE: 0, OCUPADO: 0, HIGIENIZAÇÃO: 0 }
  );

  const total = beds.length;
  const freePct = Math.round((counts.LIVRE / total) * 100);
  const occupiedPct = Math.round((counts.OCUPADO / total) * 100);
  const cleaningPct = 100 - freePct - occupiedPct;

  const highlightRing = (key) =>
    activeFeature === key
      ? 'ring-2 ring-leto-teal bg-teal-50/40 shadow-xs'
      : 'ring-1 ring-transparent';

  return (
    <div
      role="region"
      aria-label="Demonstração interativa do aplicativo móvel e dashboard web LETO sobrepostos à foto clínica"
      className={`relative overflow-hidden rounded-3xl border border-slate-200/80 bg-leto-surface p-4 shadow-soft-hover sm:p-6 ${className}`.trim()}
    >
      {/* Imagem de apoio solucao.webp com parallax sutil */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <ParallaxImage
          src={solucaoImage}
          alt=""
          width={960}
          height={720}
          offset={32}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-leto-navy/75 via-leto-navy/40 to-white/35 backdrop-blur-[1px]" />
      </div>

      {/* Mockup de Celular + Tablet sobrepostos */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-5 py-2 sm:flex-row sm:items-end lg:gap-4">
        {/* Celular: App Móvel */}
        <div className="w-full max-w-[235px] shrink-0 rounded-[2rem] border-[6px] border-leto-navy bg-leto-navy p-1.5 shadow-soft-hover sm:w-[200px] lg:w-[195px] xl:w-[215px]">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-white">
            {/* Header do App */}
            <div className="flex items-center justify-between bg-leto-navy px-3.5 py-2.5 text-white">
              <div className="flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-leto-teal" aria-hidden="true" />
                <span className="font-heading text-[11px] font-extrabold tracking-wide">
                  LETO App
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-leto-teal">
                <span className="h-1.5 w-1.5 rounded-full bg-leto-teal" aria-hidden="true" />
                Online
              </span>
            </div>

            {/* Notificação Push periódica */}
            <div className="min-h-[76px] border-b border-slate-100 bg-leto-surface/80 p-2.5">
              <AnimatePresence mode="wait">
                {pushVisible ? (
                  <m.div
                    key="push-alert"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className={`rounded-xl border border-leto-teal/50 bg-white p-2.5 transition-all ${highlightRing(
                      'gatilho'
                    )}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="inline-flex items-center gap-1 text-[9.5px] font-extrabold uppercase tracking-wider text-leto-blue-dark">
                        <BellRing className="h-3 w-3 text-leto-teal" aria-hidden="true" />
                        Notificação Push
                      </span>
                      <span className="text-[9px] font-semibold text-slate-500">agora</span>
                    </div>
                    <p className="mt-1 font-heading text-[11px] font-extrabold text-leto-navy">
                      Alta registrada: Leito 304
                    </p>
                    <p className="mt-0.5 text-[9.5px] text-slate-600">
                      Equipes acionadas automaticamente
                    </p>
                  </m.div>
                ) : (
                  <m.div
                    key="push-idle"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    className="flex h-[58px] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white/70 px-2 text-center text-[10px] font-medium text-slate-500"
                  >
                    Monitorando altas em tempo real...
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bloco de Comunicação Integrada entre Equipes */}
            <div
              className={`m-2 rounded-xl p-2 transition-all duration-300 ${highlightRing(
                'comunicacao'
              )}`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-heading text-[10px] font-extrabold uppercase tracking-wider text-leto-navy">
                  <MessagesSquare className="h-3 w-3 text-leto-blue-dark" aria-hidden="true" />
                  Equipes Integradas
                </span>
              </div>

              <ul className="space-y-1.5">
                {solutionContent.teamAlerts.map((item) => (
                  <li
                    key={item.team}
                    className="rounded-lg border border-slate-100 bg-leto-surface/70 px-2.5 py-1.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10.5px] font-bold text-leto-navy">{item.team}</span>
                      <CheckCircle2
                        className={`h-3 w-3 ${
                          item.tone === 'free' ? 'text-status-free' : 'text-status-cleaning'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[9.5px] text-slate-600">{item.status}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tablet: Dashboard Web NIR */}
        <div className="w-full max-w-[365px] min-w-0 flex-1 rounded-[1.75rem] border-[6px] border-leto-navy bg-leto-navy p-1.5 shadow-soft-hover">
          <div className="overflow-hidden rounded-[1.25rem] bg-white">
            {/* Header do Dashboard */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-leto-surface px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <Tablet className="h-4 w-4 text-leto-blue-dark" aria-hidden="true" />
                <span className="font-heading text-xs font-extrabold text-leto-navy">
                  LETO • Dashboard NIR
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-status-free motion-safe:animate-pulse"
                  aria-hidden="true"
                />
                Ao vivo
              </span>
            </div>

            {/* Mini-gráfico de ocupação (destacado na aba Dashboard) */}
            <div
              className={`m-2.5 rounded-xl border border-slate-100 bg-leto-surface/60 p-3 transition-all duration-300 ${highlightRing(
                'dashboard'
              )}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-heading text-[10.5px] font-extrabold uppercase tracking-wider text-leto-navy">
                  <BarChart3 className="h-3.5 w-3.5 text-leto-blue-dark" aria-hidden="true" />
                  Ocupação em Tempo Real
                </span>
                <span className="font-heading text-xs font-extrabold text-leto-blue-dark">
                  {occupiedPct}% ocupados
                </span>
              </div>

              {/* Barra empilhada animada */}
              <div
                aria-hidden="true"
                className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70"
              >
                <div
                  className="h-full bg-status-free transition-all duration-500 motion-reduce:transition-none"
                  style={{ width: `${freePct}%` }}
                />
                <div
                  className="h-full bg-status-occupied transition-all duration-500 motion-reduce:transition-none"
                  style={{ width: `${occupiedPct}%` }}
                />
                <div
                  className="h-full bg-status-cleaning transition-all duration-500 motion-reduce:transition-none"
                  style={{ width: `${cleaningPct}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-status-free" aria-hidden="true" />
                  Livres: {counts.LIVRE}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-status-occupied" aria-hidden="true" />
                  Ocupados: {counts.OCUPADO}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-status-cleaning" aria-hidden="true" />
                  Higien.: {counts.HIGIENIZAÇÃO}
                </span>
              </div>
            </div>

            {/* Lista de leitos com troca de status em loop (destacado na aba Rastreamento) */}
            <div
              className={`mx-2.5 mb-2.5 rounded-xl p-1.5 transition-all duration-300 ${highlightRing(
                'rastreamento'
              )}`}
            >
              <div className="mb-1 flex items-center justify-between px-1.5">
                <span className="inline-flex items-center gap-1 font-heading text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                  <Activity className="h-3 w-3 text-leto-teal-dark" aria-hidden="true" />
                  Status dos Leitos
                </span>
              </div>

              <ul className="divide-y divide-slate-100 px-1.5">
                {beds.map((bed) => (
                  <li
                    key={bed.id}
                    className="flex items-center justify-between gap-2 py-2"
                  >
                    <div className="min-w-0">
                      <p className="font-heading text-xs font-extrabold text-leto-navy">
                        {bed.id}
                      </p>
                      <p className="truncate text-[10px] text-slate-600">{bed.sector}</p>
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                      <m.div
                        key={`${bed.id}-${bed.status}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.28 }}
                      >
                        <StatusBadge
                          status={bed.status}
                          className="shrink-0 px-2 py-0.5 text-[9.5px]"
                        />
                      </m.div>
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
