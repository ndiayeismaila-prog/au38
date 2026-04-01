export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: '#0C0C0C',
        ardoise: '#1C1C1C',
        bois: { DEFAULT: '#2C1A0E', clair: '#4A2E1A' },
        bordeaux: { DEFAULT: '#6B1C2A', clair: '#8B2A3A' },
        or: { DEFAULT: '#B8943A', clair: '#CDA84A' },
        creme: '#F4EDE0',
        lin: '#EDE3D0',
        blanc: '#FAF7F2',
        cave: '#2A4A2A',
        texte: {
          fonce: '#1C0F08',
          moyen: '#5A3A20',
          clair: '#9A8060',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        serif: ['"EB Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease forwards',
        'fade-up': 'fadeUp 0.7s ease forwards',
        'pulse-dot': 'pulseDot 2s infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
      },
    },
  },
  plugins: [],
}
