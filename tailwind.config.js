/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        leto: {
          navy: '#0B4A8B',
          blue: '#1E88E5',
          'blue-dark': '#1565C0',
          teal: '#00C896',
          'teal-dark': '#008261',
          body: '#334155',
          bg: '#FFFFFF',
          surface: '#F5F9FC',
        },
        status: {
          free: '#22C55E',
          occupied: '#1E88E5',
          cleaning: '#F59E0B',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'Arial', 'sans-serif'],
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(11, 74, 139, 0.08), 0 2px 8px -2px rgba(11, 74, 139, 0.04)',
        'soft-hover':
          '0 12px 32px -6px rgba(11, 74, 139, 0.12), 0 4px 12px -2px rgba(11, 74, 139, 0.06)',
      },
    },
  },
  plugins: [],
};
