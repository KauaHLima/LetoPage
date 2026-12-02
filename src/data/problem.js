export const problemContent = {
  eyebrow: 'O Problema',
  title: 'O Desafio do Leito Ocupado',
  intro:
    'O tempo de giro do leito é o intervalo entre a alta médica e a liberação do quarto para o próximo paciente. Com comunicação manual (telefone, rádio e papel), o quarto fica horas indisponível como “leito fantasma” aguardando:',
  waitStages: [
    {
      id: 'transporte',
      icon: 'navigation',
      title: 'Transporte do paciente',
      detail: 'Espera pela remoção até a saída do hospital.',
      tag: 'Etapa 1',
      barColor: 'from-leto-blue to-leto-blue-dark',
    },
    {
      id: 'limpeza',
      icon: 'sparkles',
      title: 'Limpeza e desinfecção',
      detail: 'Hotelaria sem aviso imediato após a saída do quarto.',
      tag: 'Etapa 2',
      barColor: 'from-status-cleaning to-amber-500',
    },
    {
      id: 'medicacao',
      icon: 'pill',
      title: 'Medicação de alta',
      detail: 'Atraso na liberação e entrega pela farmácia.',
      tag: 'Etapa 3',
      barColor: 'from-leto-navy to-leto-blue',
    },
  ],
  pullQuoteLine1: 'Leito vago, mas sujo.',
  pullQuoteLine2: 'Capacidade desperdiçada.',
  manualNote:
    'A comunicação manual e fragmentada por telefone, rádio e papel cria ruídos entre equipes e transforma minutos em horas de espera.',
  consequencesTitle: 'Impactos diretos na operação hospitalar',
  consequences: [
    {
      id: 'emergencia',
      number: '01',
      icon: 'users',
      accent: 'navy',
      title: 'Filas na emergência',
      description:
        'Pacientes aguardam por horas em macas e corredores enquanto quartos já desocupados continuam travados no fluxo.',
    },
    {
      id: 'eletivas',
      number: '02',
      icon: 'calendar',
      accent: 'blue',
      title: 'Cancelamento de cirurgias eletivas',
      description:
        'A falta de previsibilidade na liberação de leitos obriga o reagendamento de procedimentos cirúrgicos programados.',
    },
    {
      id: 'sobrecarga',
      number: '03',
      icon: 'activity',
      accent: 'cleaning',
      title: 'Sobrecarga da equipe assistencial',
      description:
        'Profissionais perdem tempo valioso ligando e cobrando status entre setores em vez de focar no cuidado ao paciente.',
    },
    {
      id: 'receita',
      number: '04',
      icon: 'trendingDown',
      accent: 'teal',
      title: 'Perda de receita por diária',
      description:
        'Cada hora de leito parado reduz o giro hospitalar e representa faturamento desperdiçado em capacidade instalada.',
    },
  ],
};
