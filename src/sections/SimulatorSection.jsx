import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useInView, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  BedDouble,
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Info,
  Navigation,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BackgroundCircles,
  Button,
  Container,
  Reveal,
  SectionTitle,
  StatusBadge,
} from '../components';
import { simulatorContent } from '../data/simulator';

function formatSimulatedTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600) % 24;
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}

function formatElapsed(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function playSoftTone(frequency = 660, duration = 0.09) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    setTimeout(() => ctx.close(), 250);
  } catch {
    // Ignora caso áudio seja bloqueado pelo navegador
  }
}

const INITIAL_SIM_SECONDS = 9 * 3600 + 15 * 60;

const STAGE_ICON_MAP = {
  1: ClipboardCheck,
  2: BellRing,
  3: Navigation,
  4: Sparkles,
  5: CheckCircle2,
};

const STATUS_CARD_STYLES = {
  LIVRE: {
    border: 'border-emerald-200/90 border-t-status-free',
    bg: 'bg-emerald-50/25',
    iconBg: 'bg-emerald-100/80 text-emerald-800',
    Icon: CheckCircle2,
  },
  OCUPADO: {
    border: 'border-blue-200/80 border-t-status-occupied',
    bg: 'bg-white',
    iconBg: 'bg-blue-50 text-leto-blue-dark',
    Icon: BedDouble,
  },
  HIGIENIZAÇÃO: {
    border: 'border-amber-200/90 border-t-status-cleaning',
    bg: 'bg-amber-50/30',
    iconBg: 'bg-amber-100/80 text-amber-800',
    Icon: Sparkles,
  },
};

function createInitialBeds() {
  const initialOffsets = [420, 290, 95, 18, 510, 42];
  return simulatorContent.initialBeds.map((b, i) => ({
    ...b,
    elapsedSeconds: initialOffsets[i] ?? 0,
  }));
}

function createInitialLog() {
  return [
    {
      id: 'init-1',
      time: formatSimulatedTime(INITIAL_SIM_SECONDS),
      bedId: 'Sistema',
      stage: 'Painel sincronizado',
      detail: 'Pronto para registrar altas e monitorar o giro de leitos.',
      stepIndex: 0,
      tone: 'info',
    },
  ];
}

export default function SimulatorSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  const [beds, setBeds] = useState(createInitialBeds);
  const [logs, setLogs] = useState(createInitialLog);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const isPlayingRef = useRef(isPlaying);
  const soundEnabledRef = useRef(soundEnabled);
  const simClockRef = useRef(INITIAL_SIM_SECONDS);
  const eventCounterRef = useRef(1);
  const activeQueuesRef = useRef([]);
  const autoStartedRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  // Cronômetro vivo por leito (1s real = 1s exibido)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return undefined;
    const ticker = setInterval(() => {
      setBeds((prev) =>
        prev.map((bed) => ({
          ...bed,
          elapsedSeconds: bed.elapsedSeconds + 1,
        }))
      );
    }, 1000);
    return () => clearInterval(ticker);
  }, [isPlaying, prefersReducedMotion]);

  // Motor de avanço de etapas com suporte a Play / Pause
  useEffect(() => {
    const stepTicker = setInterval(() => {
      if (!isPlayingRef.current || activeQueuesRef.current.length === 0) return;

      const now = Date.now();
      const remaining = [];

      activeQueuesRef.current.forEach((task) => {
        if (now < task.nextRunAt) {
          remaining.push(task);
          return;
        }

        const step = simulatorContent.dischargeSequence[task.nextIndex];
        if (!step) return;

        simClockRef.current += task.nextIndex === 0 ? 15 : 210;
        const timestamp = formatSimulatedTime(simClockRef.current);
        eventCounterRef.current += 1;
        const isFinalStep =
          task.nextIndex === simulatorContent.dischargeSequence.length - 1;

        setBeds((prev) =>
          prev.map((bed) =>
            bed.id === task.bedId
              ? {
                  ...bed,
                  status: step.status,
                  stageLabel: step.stageLabel,
                  stepIndex: step.stepIndex,
                  inProgress: !isFinalStep,
                  elapsedSeconds: 0,
                }
              : bed
          )
        );

        setLogs((prev) => [
          {
            id: `evt-${eventCounterRef.current}`,
            time: timestamp,
            bedId: task.bedId,
            stage: step.stageLabel,
            detail: step.logDetail,
            stepIndex: step.stepIndex,
            tone: isFinalStep
              ? 'success'
              : step.status === 'HIGIENIZAÇÃO'
                ? 'cleaning'
                : 'active',
          },
          ...prev,
        ]);

        if (soundEnabledRef.current) {
          playSoftTone(isFinalStep ? 880 : 580, isFinalStep ? 0.14 : 0.08);
        }

        if (isFinalStep) {
          setCompletedCount((c) => c + 1);
        } else {
          remaining.push({
            bedId: task.bedId,
            nextIndex: task.nextIndex + 1,
            nextRunAt: now + simulatorContent.stepDelayMs,
          });
        }
      });

      activeQueuesRef.current = remaining;
    }, 250);

    return () => clearInterval(stepTicker);
  }, []);

  const startDischargeForBed = useCallback((bedId) => {
    const alreadyQueued = activeQueuesRef.current.some((t) => t.bedId === bedId);
    if (alreadyQueued) return;

    setBeds((prev) => {
      const target = prev.find((b) => b.id === bedId);
      if (!target || target.status !== 'OCUPADO' || target.inProgress) return prev;

      activeQueuesRef.current.push({
        bedId,
        nextIndex: 0,
        nextRunAt: Date.now(),
      });

      return prev.map((bed) =>
        bed.id === bedId ? { ...bed, inProgress: true } : bed
      );
    });

    setIsPlaying(true);
  }, []);

  // Modo automático ao entrar na viewport
  useEffect(() => {
    if (!isInView || autoStartedRef.current || prefersReducedMotion) return;
    autoStartedRef.current = true;

    const autoTimer = setTimeout(() => {
      startDischargeForBed('Leito 101');
    }, 650);

    return () => clearTimeout(autoTimer);
  }, [isInView, prefersReducedMotion, startDischargeForBed]);

  const handleReset = () => {
    activeQueuesRef.current = [];
    simClockRef.current = INITIAL_SIM_SECONDS;
    eventCounterRef.current = 1;
    setBeds(createInitialBeds());
    setLogs(createInitialLog());
    setCompletedCount(0);
    setIsPlaying(true);
  };

  const counts = beds.reduce(
    (acc, bed) => {
      acc[bed.status] = (acc[bed.status] || 0) + 1;
      return acc;
    },
    { LIVRE: 0, HIGIENIZAÇÃO: 0, OCUPADO: 0 }
  );

  return (
    <section
      id="simulador"
      ref={sectionRef}
      aria-labelledby="simulador-title"
      className="relative overflow-hidden bg-leto-bg py-24 sm:py-32"
    >
      <BackgroundCircles variant="topLeftBottomRight" />

      <Container className="relative z-10">
        <Reveal>
          <SectionTitle
            id="simulador-title"
            eyebrow={simulatorContent.eyebrow}
            title={simulatorContent.title}
            subtitle={simulatorContent.subtitle}
            align="center"
          />
        </Reveal>

        {/* Moldura de janela de navegador / tablet com cabeçalho do dashboard */}
        <Reveal delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-soft-hover">
            {/* Barra superior de navegador */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-leto-navy px-4 py-3 text-white sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="hidden rounded-lg bg-white/10 px-3 py-1 font-mono text-xs text-slate-200 sm:block">
                  app.leto.health/nir/tempo-real
                </div>
              </div>

              {/* Controles: Play/Pause, Som (desativado por padrão) e Reiniciar */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-pressed={!isPlaying}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-leto-teal" aria-hidden="true" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-leto-teal" aria-hidden="true" />
                      <span>Continuar</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setSoundEnabled((prev) => !prev)}
                  aria-pressed={soundEnabled}
                  aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  {soundEnabled ? (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-leto-teal" aria-hidden="true" />
                      <span className="hidden sm:inline">Som ativo</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                      <span className="hidden sm:inline">Sem som</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reiniciar</span>
                </button>
              </div>
            </div>

            {/* Cabeçalho interno do Dashboard + Contadores */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 bg-leto-surface px-4 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-leto-blue-dark shadow-2xs">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-leto-navy sm:text-base">
                    LETO • Central de Giro de Leitos (NIR)
                  </h3>
                  <p className="text-xs text-slate-600">
                    {isPlaying
                      ? 'Simulação em execução • Clique em “Registrar alta” em qualquer leito ocupado'
                      : 'Simulação pausada'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-3">
                <div className="rounded-xl border border-emerald-200/80 bg-white px-3 py-1.5 text-center">
                  <span className="block text-[10px] font-bold uppercase text-emerald-800">
                    Livres
                  </span>
                  <span className="font-heading text-lg font-extrabold text-emerald-800">
                    {counts.LIVRE}
                  </span>
                </div>
                <div className="rounded-xl border border-amber-200/80 bg-white px-3 py-1.5 text-center">
                  <span className="block text-[10px] font-bold uppercase text-amber-900">
                    Higien.
                  </span>
                  <span className="font-heading text-lg font-extrabold text-amber-800">
                    {counts.HIGIENIZAÇÃO}
                  </span>
                </div>
                <div className="rounded-xl border border-blue-200/80 bg-white px-3 py-1.5 text-center">
                  <span className="block text-[10px] font-bold uppercase text-blue-800">
                    Ocupados
                  </span>
                  <span className="font-heading text-lg font-extrabold text-blue-800">
                    {counts.OCUPADO}
                  </span>
                </div>
              </div>
            </div>

            {/* Corpo do Dashboard: 6 leitos + Linha do tempo de eventos */}
            <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12">
              {/* Lista de 6 leitos */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {beds.map((bed) => {
                  const styleCfg =
                    STATUS_CARD_STYLES[bed.status] ?? STATUS_CARD_STYLES.OCUPADO;
                  const StatusIcon = styleCfg.Icon;
                  const canDischarge = bed.status === 'OCUPADO' && !bed.inProgress;
                  const progressPercent = bed.inProgress ? (bed.stepIndex / 5) * 100 : 0;

                  return (
                    <m.div
                      key={bed.id}
                      layout={!prefersReducedMotion}
                      transition={{ duration: 0.25 }}
                      className={`flex flex-col justify-between rounded-2xl border border-t-2 p-4 shadow-2xs transition-colors duration-300 ${
                        styleCfg.border
                      } ${styleCfg.bg} ${
                        bed.inProgress ? 'ring-2 ring-leto-blue/25' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${styleCfg.iconBg}`}
                            >
                              <StatusIcon className="h-4.5 w-4.5" />
                            </span>
                            <div>
                              <h4 className="font-heading text-sm font-extrabold text-leto-navy">
                                {bed.id}
                              </h4>
                              <p className="text-[11px] text-slate-600">{bed.sector}</p>
                            </div>
                          </div>

                          <AnimatePresence mode="wait" initial={false}>
                            <m.div
                              key={`${bed.id}-${bed.status}`}
                              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.22 }}
                            >
                              <StatusBadge
                                status={bed.status}
                                pulse={bed.inProgress || bed.status === 'HIGIENIZAÇÃO'}
                              />
                            </m.div>
                          </AnimatePresence>
                        </div>

                        {/* Etapa atual + cronômetro vivo */}
                        <div className="mt-3.5 flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-medium text-leto-body">
                            {bed.stageLabel}
                          </span>
                          <span
                            title="Tempo decorrido no status atual"
                            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[11px] font-semibold text-leto-navy shadow-2xs"
                          >
                            <Clock className="h-3 w-3 text-leto-blue-dark" aria-hidden="true" />
                            {formatElapsed(bed.elapsedSeconds)}
                          </span>
                        </div>

                        {bed.inProgress && (
                          <div className="mt-2.5">
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                              <div
                                className="h-full rounded-full bg-leto-teal transition-all duration-500 motion-reduce:transition-none"
                                style={{ width: `${progressPercent}%` }}
                              />
                            </div>
                            <p className="mt-1 text-[11px] font-medium text-slate-600">
                              Etapa {bed.stepIndex} de 5 em andamento...
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-3.5 border-t border-slate-200/60 pt-3">
                        {canDischarge ? (
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            onClick={() => startDischargeForBed(bed.id)}
                            className="w-full"
                          >
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Registrar alta
                          </Button>
                        ) : bed.inProgress ? (
                          <span className="inline-flex w-full items-center justify-center rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-leto-blue-dark">
                            Orquestrando giro automático...
                          </span>
                        ) : bed.status === 'HIGIENIZAÇÃO' ? (
                          <span className="inline-flex w-full items-center justify-center rounded-xl bg-amber-100/70 px-3 py-2 text-xs font-semibold text-amber-900">
                            Aguardando conclusão da limpeza
                          </span>
                        ) : (
                          <span className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-100/70 px-3 py-2 text-xs font-semibold text-emerald-900">
                            Disponível para o NIR
                          </span>
                        )}
                      </div>
                    </m.div>
                  );
                })}
              </div>

              {/* Painel lateral: Linha do tempo de eventos com ícones e animação */}
              <aside
                aria-label="Linha do tempo de eventos do simulador"
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-leto-surface/60 lg:col-span-5"
              >
                <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-4 py-3">
                  <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-leto-navy">
                    Linha do Tempo de Eventos
                  </span>
                  <span className="rounded-full bg-leto-surface px-2.5 py-0.5 text-[11px] font-semibold text-leto-blue-dark">
                    {logs.length} {logs.length === 1 ? 'evento' : 'eventos'}
                  </span>
                </div>

                <ol
                  aria-live="polite"
                  className="relative max-h-[430px] flex-1 space-y-2.5 overflow-y-auto p-4"
                >
                  <AnimatePresence initial={false}>
                    {logs.map((entry) => {
                      const EventIcon = STAGE_ICON_MAP[entry.stepIndex] ?? Activity;
                      const badgeTone =
                        entry.tone === 'success'
                          ? 'bg-emerald-100 text-emerald-800'
                          : entry.tone === 'cleaning'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-leto-blue-dark';

                      return (
                        <m.li
                          key={entry.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs"
                        >
                          <span
                            aria-hidden="true"
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${badgeTone}`}
                          >
                            <EventIcon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-bold text-leto-navy">
                                {entry.bedId}{' '}
                                <span className="font-normal text-slate-400">•</span>{' '}
                                <span className="text-leto-blue-dark">{entry.stage}</span>
                              </p>
                              <time className="font-mono text-[11px] font-medium text-slate-600">
                                {entry.time}
                              </time>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-leto-body">
                              {entry.detail}
                            </p>
                          </div>
                        </m.li>
                      );
                    })}
                  </AnimatePresence>
                </ol>
              </aside>
            </div>

            {/* Gráfico ilustrativo "Tempo de giro: antes vs. depois" ao final da simulação */}
            <AnimatePresence>
              {completedCount > 0 && (
                <m.div
                  initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="overflow-hidden border-t border-slate-200/80 bg-leto-surface px-4 py-5 sm:px-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4.5 w-4.5 text-leto-blue-dark" aria-hidden="true" />
                      <h4 className="font-heading text-sm font-extrabold text-leto-navy">
                        Tempo de giro: antes vs. depois
                      </h4>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs">
                      Ilustrativo • Meta projetada
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {/* Barra Antes */}
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs font-semibold text-leto-body">
                        <span>Antes (comunicação manual: telefone, rádio e papel)</span>
                        <span className="font-heading font-bold text-slate-700">Referência (100%)</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                        <m.div
                          initial={prefersReducedMotion ? { width: '100%' } : { width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                          className="h-full rounded-full bg-slate-400"
                        />
                      </div>
                    </div>

                    {/* Barra Depois */}
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs font-semibold text-leto-navy">
                        <span>Depois (orquestração automatizada com LETO)</span>
                        <span className="font-heading font-extrabold text-leto-teal-dark">
                          Até 40% menor (meta)
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                        <m.div
                          initial={prefersReducedMotion ? { width: '60%' } : { width: 0 }}
                          animate={{ width: '60%' }}
                          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-leto-blue-dark to-leto-teal"
                        />
                      </div>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Aviso discreto */}
        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-slate-600">
          <Info className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
          <span>{simulatorContent.disclaimer}</span>
        </p>
      </Container>
    </section>
  );
}
