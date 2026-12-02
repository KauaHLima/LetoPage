export const roadmapContent = {
  eyebrow: 'Evolução do Produto',
  title: 'Roadmap',
  subtitle:
    'Entrega incremental orientada a valor: validamos rapidamente a operação essencial no hospital antes de expandir para integrações legadas e analytics avançado.',
  milestones: [
    { id: 'm0', label: 'Mês 0', title: 'Kickoff & Setup' },
    { id: 'm2', label: 'Mês 2', title: 'Entrega do MVP' },
    { id: 'm18', label: 'Mês 18', title: 'Sistema Completo' },
  ],
  phases: [
    {
      id: 'fase-1',
      badge: 'FASE 1 • MVP',
      duration: '2 meses',
      accent: 'teal',
      title: 'MVP Operacional',
      summary: 'Validação rápida do fluxo essencial de giro de leitos em tempo real.',
      items: [
        'Cadastro básico de usuários',
        'Cadastro de leitos',
        'Alteração de status em tempo real',
        'Registro de internação e alta',
        'Notificações em tempo real para as equipes',
      ],
    },
    {
      id: 'fase-2',
      badge: 'FASE 2 • ESCALA',
      duration: '18 meses',
      accent: 'blue',
      title: 'Sistema Completo',
      summary: 'Integração profunda ao ecossistema hospitalar e inteligência gerencial.',
      items: [
        'Integração com prontuários eletrônicos e ERPs legados',
        'Painéis analíticos avançados de KPIs de giro de leito',
        'Acompanhamento de tempo médio de permanência (TMP)',
      ],
    },
  ],
  scopeNote:
    'Foco primeiro na dor principal: funcionalidades acessórias (como mapas 3D e previsões complexas de IA) ficam fora da primeira versão.',
};
