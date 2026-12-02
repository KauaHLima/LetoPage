export const solutionContent = {
  eyebrow: 'A Solução',
  title: 'LETO: O Uber da Gestão de Leitos',
  description:
    'O LETO é uma plataforma composta por aplicativo móvel e dashboard web que coordena todas as etapas do processo de alta, funcionando como um “Uber da logística hospitalar”. Ele automatiza alertas, acompanha o status de cada leito e fornece dados em tempo real para a gestão.',
  highlights: [
    {
      id: 'gatilho',
      icon: 'bell',
      title: 'Gatilho de Alta Automático',
      description:
        'Assim que a alta médica é registrada, o sistema dispara notificações push instantâneas para transporte, higienização e farmácia.',
      mockupHint: 'Destaque no mockup: Notificação push no aplicativo',
    },
    {
      id: 'rastreamento',
      icon: 'activity',
      title: 'Rastreamento de Status em Tempo Real',
      description:
        'Acompanhe cada transição de status do leito ao vivo — de OCUPADO para HIGIENIZAÇÃO até LIVRE — sem ligações ou planilhas.',
      mockupHint: 'Destaque no mockup: Lista de leitos atualizada ao vivo',
    },
    {
      id: 'dashboard',
      icon: 'dashboard',
      title: 'Dashboard Centralizado para Gestão',
      description:
        'Visão unificada para o NIR e a recepção acompanharem taxa de ocupação, distribuição de leitos e gargalos por ala.',
      mockupHint: 'Destaque no mockup: Mini-gráfico de ocupação do NIR',
    },
    {
      id: 'comunicacao',
      icon: 'messages',
      title: 'Comunicação Integrada entre Equipes',
      description:
        'Substitui telefone, rádio e papel por alertas coordenados entre enfermagem, hotelaria, transporte e farmácia no mesmo fluxo.',
      mockupHint: 'Destaque no mockup: Coordenação de equipes no app',
    },
  ],
  initialBeds: [
    { id: 'Leito 301', sector: 'Clínica Médica', status: 'LIVRE' },
    { id: 'Leito 302', sector: 'Ala Cirúrgica', status: 'HIGIENIZAÇÃO' },
    { id: 'Leito 303', sector: 'Cardiologia', status: 'OCUPADO' },
    { id: 'Leito 304', sector: 'Ortopedia', status: 'HIGIENIZAÇÃO' },
    { id: 'Leito 305', sector: 'Observação', status: 'LIVRE' },
  ],
  teamAlerts: [
    { team: 'Transporte', status: 'Paciente liberado • Concluído', tone: 'free' },
    { team: 'Higienização', status: 'Limpeza em curso • Leito 304', tone: 'cleaning' },
    { team: 'Farmácia', status: 'Medicação de alta entregue', tone: 'free' },
  ],
};
