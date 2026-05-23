/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        lato: ['Lato', 'sans-serif'],
      },
      colors: {
        cream: '#f5f0e8',
        'warm-white': '#faf7f2',
        gold: '#c9a84c',
        'gold-light': '#e2c27d',
        'gold-dim': '#8a6f2e',
        espresso: '#1a0f07',
        dark: '#0e0905',
        mid: '#2b1d10',
        mocha: '#3d2812',
        'text-muted': '#9e8a6e',
      }
    },
  },
  plugins: [],
}