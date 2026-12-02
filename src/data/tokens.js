export const tokens = {
  colors: {
    navy: '#0B4A8B',
    blue: '#1E88E5',
    blueDark: '#1565C0',
    teal: '#00C896',
    body: '#334155',
    background: '#FFFFFF',
    surface: '#F5F9FC',
    status: {
      LIVRE: {
        hex: '#22C55E',
        label: 'LIVRE',
        bgClass: 'bg-emerald-50',
        textClass: 'text-emerald-800',
        borderClass: 'border-emerald-200',
        dotColor: '#22C55E',
      },
      OCUPADO: {
        hex: '#1E88E5',
        label: 'OCUPADO',
        bgClass: 'bg-blue-50',
        textClass: 'text-blue-800',
        borderClass: 'border-blue-200',
        dotColor: '#1E88E5',
      },
      HIGIENIZAÇÃO: {
        hex: '#F59E0B',
        label: 'HIGIENIZAÇÃO',
        bgClass: 'bg-amber-50',
        textClass: 'text-amber-800',
        borderClass: 'border-amber-200',
        dotColor: '#F59E0B',
      },
    },
  },
  typography: {
    heading: '"Montserrat", Arial, sans-serif',
    body: '"Inter", Arial, sans-serif',
  },
  radii: {
    card: '1rem', // rounded-2xl
    button: '0.75rem', // rounded-xl
  },
};

export const BED_STATUS = {
  FREE: 'LIVRE',
  OCCUPIED: 'OCUPADO',
  CLEANING: 'HIGIENIZAÇÃO',
};
