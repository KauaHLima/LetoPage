export const risksContent = {
  eyebrow: 'Governança & Confiabilidade',
  title: 'Riscos e Mitigações: Garantindo a Continuidade Operacional',
  subtitle:
    'Ambientes hospitalares exigem resiliência, segurança jurídica e adoção rápida. Mapeamos os principais riscos operacionais e as salvaguardas técnicas e humanas do LETO.',
  items: [
    {
      code: 'RISCO 01',
      icon: 'cloud',
      title: 'Dependência Tecnológica',
      mitigation:
        'Modo offline para registros críticos e redundância de servidores em nuvem com alta disponibilidade (meta de SLA 99,9%).',
    },
    {
      code: 'RISCO 02',
      icon: 'users',
      title: 'Baixa Adesão das Equipes',
      mitigation:
        'Interface intuitiva focada em UX, treinamentos gamificados e suporte técnico presencial nas primeiras semanas.',
    },
    {
      code: 'RISCO 03',
      icon: 'cable',
      title: 'Falhas de Integração',
      mitigation:
        'APIs robustas com validação de dados e monitoramento em tempo real das conexões com sistemas legados.',
    },
    {
      code: 'RISCO 04',
      icon: 'shield',
      title: 'Segurança de Dados (LGPD)',
      mitigation:
        'Criptografia, controle de acesso por níveis de permissão e auditoria completa de logs.',
    },
  ],
};
