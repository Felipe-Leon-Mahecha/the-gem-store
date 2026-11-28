/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#090D18',
        surface: {
          DEFAULT: '#111827',
          2: '#182338',
          3: '#1E2B44',
        },
        line: {
          DEFAULT: '#2C3B54',
          2: '#3A4D6B',
        },
        content: {
          DEFAULT: '#E8EEF8',
          muted: '#9AA8BE',
        },
        accent: {
          cyan: '#53E3ED',
          lime: '#C6FB55',
          gold: '#FFD166',
          purple: '#AE7BFF',
          pink: '#F45FA6',
          red: '#FF6372',
        },
        rarity: {
          basico: '#9BA9BD',
          especial: '#36D9D0',
          epica: '#AD76FF',
          demon: '#FF6A4D',
          vip: '#FFD166',
          legendario: '#FFB62E',
          exclusivo: '#FB6EAE',
        },
        admin: {
          bg: '#120A18',
          1: '#1C1126',
          2: '#26173A',
          line: '#4B2A5E',
          text: '#D9C8E6',
          accent: '#FFB62E',
        },
      },
      fontFamily: {
        sans: ['Rajdhani', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '20px',
        panel: '28px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 18px 40px -18px rgba(0,0,0,0.8)',
        'glow-cyan': '0 0 22px rgba(83,227,237,0.25)',
        'glow-gold': '0 0 34px rgba(255,209,102,0.19)',
      },
      minHeight: {
        touch: '44px',
      },
    },
  },
  plugins: [],
}
