import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#F5F1EB', alt: '#EDE8DF' },
        text: { DEFAULT: '#2C2820', muted: '#8A8378' },
        accent: { DEFAULT: '#D4A76A', dark: '#B8904F' },
        warm: '#D4A76A',
        border: '#D6D0C4',
        white: '#FEFCF6',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
