/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EA',
        paper: '#FFFDF8',
        alabaster: '#FFFDF8',
        linen: '#F0E8D9',
        ink: '#26231F',
        charcoal: '#26231F',
        espresso: '#3A2A1E',
        teak: '#8B5E3C',
        'teak-dark': '#6E492D',
        brass: '#C9A15C',
        sage: '#6F7B63',
        line: '#DDD4C3',
        hairline: '#DDD4C3',
        'hairline-strong': '#C5B9A3',
        mute: '#6B645A',
        muted: '#6B645A',
        stone: '#585148',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Outfit', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Outfit', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widest: '0.24em',
      },
      maxWidth: {
        editorial: '1280px',
      },
    },
  },
  plugins: [],
};
