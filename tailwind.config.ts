import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2.5rem',
      },
      screens: {
        '2xl': '1360px',
      },
    },
    extend: {
      colors: {
        /* Superfícies quentes e claras */
        porcelain: '#FDFAF7',
        cream: '#F7F1EA',
        linen: '#F1E8DF',
        sand: '#E8E1D1',
        blush: '#EFE0D8',
        /*
         * Tons de marca.
         * Os valores foram calibrados para atender ao contraste WCAG AA:
         * `taupe` (texto secundário) ≥ 4.5:1 sobre porcelain, cream e linen;
         * `champagne` (ícones e traços) ≥ 3:1; `rose` é usado em mensagens
         * de erro e por isso segue o critério de texto pequeno.
         */
        peach: '#D8B69F',
        rose: '#A85B57',
        taupe: {
          DEFAULT: '#83594D',
          /* Decorativo (numerais, aspas). Atende 3:1 para texto grande. */
          soft: '#9C8875',
          deep: '#6F4A40',
        },
        champagne: {
          DEFAULT: '#8C6C4C',
          light: '#CBAE8E',
          deep: '#75593E',
        },
        umber: {
          DEFAULT: '#4B342C',
          soft: '#6B5248',
          deep: '#2F201A',
        },
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-sm': ['2.25rem', { lineHeight: '1.12', letterSpacing: '-0.01em' }],
        display: ['3.25rem', { lineHeight: '1.06', letterSpacing: '-0.015em' }],
        'display-lg': ['4.25rem', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      borderRadius: {
        card: '1.25rem',
        xl2: '1.75rem',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 2px 8px -4px rgba(75, 52, 44, 0.10), 0 12px 32px -18px rgba(75, 52, 44, 0.22)',
        lifted: '0 6px 16px -8px rgba(75, 52, 44, 0.16), 0 26px 54px -26px rgba(75, 52, 44, 0.30)',
        inset: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
      },
      maxWidth: {
        content: '1360px',
        prose: '68ch',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.6s ease both',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}

export default config
