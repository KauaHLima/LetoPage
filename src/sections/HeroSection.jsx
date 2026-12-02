import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BedDouble, BellRing, CheckCircle2, ChevronDown, Radio } from 'lucide-react';
import heroImage from '../assets/images/hero.webp';
import Button from '../components/Button';
import Container from '../components/Container';
import { usePageReady } from '../context/PageReadyContext';
import { heroContent } from '../data/site';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CARD_ICONS = {
  check: {
    Icon: CheckCircle2,
    wrapClass: 'bg-emerald-50 text-emerald-800',
  },
  bell: {
    Icon: BellRing,
    wrapClass: 'bg-blue-50 text-leto-blue-dark',
  },
  bed: {
    Icon: BedDouble,
    wrapClass: 'bg-teal-50 text-leto-teal-dark',
  },
};

const ORBIT_CLASSES = ['animate-orbit-1', 'animate-orbit-2', 'animate-orbit-3'];

function AnimatedCounter({ prefix = '', target, suffix = '', reducedMotion, ready }) {
  const ref = useRef(null);
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return undefined;
    }

    if (!ready) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    let frameId;
    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;
      const duration = 900;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [ready, reducedMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const pageReady = usePageReady();

  const wordsPart1 = heroContent.headlinePart1.split(' ');
  const wordsPart2 = heroContent.headlinePart2.split(' ');

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden bg-leto-bg pb-10 pt-12 sm:pb-12 sm:pt-16 lg:pt-20"
    >
      {/* 3 blobs de gradiente suaves com movimento lento via CSS keyframes (GPU) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-blob-1 absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full sm:h-[36rem] sm:w-[36rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(30, 136, 229, 0.13) 0%, rgba(0, 200, 150, 0.05) 45%, transparent 70%)',
          }}
        />
        <div
          className="animate-blob-2 absolute -right-28 top-12 h-[26rem] w-[26rem] rounded-full sm:h-[34rem] sm:w-[34rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 200, 150, 0.13) 0%, rgba(30, 136, 229, 0.05) 45%, transparent 70%)',
          }}
        />
        <div
          className="animate-blob-3 absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full sm:h-[30rem] sm:w-[30rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(11, 74, 139, 0.08) 0%, rgba(30, 136, 229, 0.04) 45%, transparent 70%)',
          }}
        />
      </div>

      <Container className="relative z-10 flex flex-1 flex-col justify-center">
        {/* Layout em duas colunas: texto à esquerda, imagem orgânica à direita */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda: Tipografia + CTAs */}
          <div className="lg:col-span-6">
            <div
              aria-hidden="true"
              className="mb-5 h-1.5 w-14 rounded-full bg-leto-teal"
            />

            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-leto-blue-dark sm:text-sm">
              {heroContent.subtitle}
            </p>

            {/* Título grande com clamp(3rem, 8vw, 7rem) — recebe foco acessível após o loader */}
            <h1
              id="hero-title"
              tabIndex={-1}
              className="mt-2 font-heading font-extrabold leading-[0.98] tracking-tight text-leto-navy focus:outline-none"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
            >
              {heroContent.brandTitle}
            </h1>

            {/* Headline com revelação palavra por palavra sincronizada com pageReady */}
            <p className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-[2.75rem]">
              <span className="inline-flex flex-wrap gap-x-2.5 text-leto-navy">
                {wordsPart1.map((word, index) => (
                  <span
                    key={`p1-${word}-${index}`}
                    style={pageReady ? { animationDelay: `${80 + index * 90}ms` } : undefined}
                    className={`inline-block ${
                      pageReady ? 'animate-word-reveal' : 'opacity-0'
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </span>{' '}
              <span className="inline-flex flex-wrap gap-x-2.5">
                {wordsPart2.map((word, index) => (
                  <span
                    key={`p2-${word}-${index}`}
                    style={
                      pageReady
                        ? { animationDelay: `${80 + (wordsPart1.length + index) * 90}ms` }
                        : undefined
                    }
                    className={`inline-block bg-gradient-to-r from-leto-blue-dark via-leto-teal-dark to-leto-blue-dark bg-clip-text text-transparent ${
                      pageReady ? 'animate-word-reveal animate-gradient-text' : 'opacity-0'
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-leto-body sm:text-lg">
              {heroContent.description}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <Button href={heroContent.primaryCta.href} variant="primary" size="lg">
                {heroContent.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={heroContent.secondaryCta.href} variant="secondary" size="lg">
                {heroContent.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Coluna Direita: Imagem hero.webp em moldura orgânica + 3 cards flutuantes (CSS GPU) */}
          <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
            <div className="relative mx-auto max-w-[460px] py-4 sm:py-6">
              {/* Halo orgânico atrás da foto */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10"
                style={{
                  background:
                    'radial-gradient(circle, rgba(30, 136, 229, 0.16) 0%, rgba(0, 200, 150, 0.12) 45%, transparent 70%)',
                }}
              />

              {/* Moldura orgânica (blob / border-radius assimétrico) com flutuação y de 6s em GPU */}
              <div
                className="animate-float-y relative overflow-hidden border-4 border-white bg-leto-surface shadow-soft-hover"
                style={{ borderRadius: '58% 42% 46% 54% / 44% 52% 48% 56%' }}
              >
                <img
                  src={heroImage}
                  alt="Coordenação hospitalar moderna utilizando o LETO para acompanhar o giro de leitos em tempo real"
                  width={900}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/4.2] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-leto-navy/15 via-transparent to-transparent"
                />
              </div>

              {/* 3 Cards flutuantes glassmorphism em órbita leve via CSS keyframes */}
              {heroContent.floatingCards.map((card, index) => {
                const { Icon, wrapClass } = CARD_ICONS[card.icon] ?? CARD_ICONS.check;
                const orbitClass = ORBIT_CLASSES[index % ORBIT_CLASSES.length];

                return (
                  <div
                    key={card.id}
                    className={`absolute z-20 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-soft backdrop-blur-md sm:px-4 sm:py-3 ${orbitClass} ${card.positionClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${wrapClass}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="whitespace-nowrap font-heading text-xs font-extrabold text-leto-navy sm:text-sm">
                        {card.label}
                      </p>
                      <p className="whitespace-nowrap text-[11px] font-medium text-slate-600">
                        {card.sublabel}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Faixa de estatísticas com contadores animados */}
        <div
          aria-label="Destaques operacionais do LETO"
          className="mt-14 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-slate-200/80 sm:p-6 lg:mt-16"
        >
          {heroContent.stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center justify-center px-3 py-1 text-center"
            >
              <p className="font-heading text-2xl font-extrabold tracking-tight text-leto-navy sm:text-3xl">
                {stat.type === 'counter' ? (
                  <AnimatedCounter
                    prefix={stat.prefix}
                    target={stat.target}
                    suffix={stat.suffix}
                    reducedMotion={prefersReducedMotion}
                    ready={pageReady}
                  />
                ) : (
                  <span className="inline-flex items-center gap-2 text-leto-blue-dark">
                    <Radio
                      className="h-5 w-5 text-leto-teal-dark motion-safe:animate-pulse"
                      aria-hidden="true"
                    />
                    {stat.value}
                  </span>
                )}
              </p>
              <p className="mt-1 text-xs font-medium text-leto-body sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Indicador de scroll animado no rodapé do Hero */}
      <div className="relative z-10 mt-8 flex justify-center">
        <a
          href="#problema"
          aria-label="Rolar para a seção O Problema"
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-leto-blue-dark"
        >
          <span>Role para explorar</span>
          <span
            aria-hidden="true"
            className="animate-scroll-bob flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white shadow-2xs transition-colors group-hover:border-leto-blue-dark"
          >
            <ChevronDown className="h-4 w-4 text-leto-navy group-hover:text-leto-blue-dark" />
          </span>
        </a>
      </div>
    </section>
  );
}
