export const siteConfig = {
  name: 'LETO',
  tagline: 'Menos espera, mais cuidado.',
  positioning: 'O Uber da logística hospitalar',
  navLinks: [
    { label: 'O Problema', href: '#problema' },
    { label: 'A Solução', href: '#solucao' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Resultados', href: '#resultados' },
    { label: 'Roadmap', href: '#roadmap' },
  ],
  headerCta: {
    label: 'Conhecer o LETO',
    href: '#solucao',
  },
};

export const heroContent = {
  brandTitle: 'LETO',
  subtitle: 'Otimização do Fluxo do Paciente',
  headlinePart1: 'Menos espera.',
  headlinePart2: 'Mais cuidado.',
  description:
    'O LETO coordena todas as etapas da alta hospitalar — do registro médico à higienização — e entrega o leito livre mais rápido, em tempo real.',
  primaryCta: {
    label: 'Ver como funciona',
    href: '#como-funciona',
  },
  secondaryCta: {
    label: 'Falar com a equipe',
    href: '#contato',
  },
  floatingCards: [
    {
      id: 'alta',
      icon: 'check',
      label: 'Alta registrada ✓',
      sublabel: 'Disparo imediato',
      positionClass: '-left-2 top-6 sm:-left-6 sm:top-10',
    },
    {
      id: 'equipe',
      icon: 'bell',
      label: 'Equipe notificada',
      sublabel: 'Transporte e limpeza',
      positionClass: '-right-2 top-1/2 -translate-y-1/2 sm:-right-6',
    },
    {
      id: 'livre',
      icon: 'bed',
      label: 'Leito livre',
      sublabel: 'NIR atualizado',
      positionClass: 'bottom-4 left-4 sm:-bottom-3 sm:left-10',
    },
  ],
  stats: [
    {
      id: 'giro',
      type: 'counter',
      prefix: 'até ',
      target: 40,
      suffix: '%',
      label: 'menos tempo de giro (meta)',
    },
    {
      id: 'tempo-real',
      type: 'live',
      value: 'Tempo real',
      label: 'sincronização entre equipes e NIR',
    },
    {
      id: 'etapas',
      type: 'counter',
      prefix: '',
      target: 5,
      suffix: '',
      label: 'etapas automatizadas',
    },
  ],
};
