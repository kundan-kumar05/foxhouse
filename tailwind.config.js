/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fox-copper': '#A63D2B',
        'deep-copper': '#78291F',
        'copper-glow': '#C8533E',
        'charcoal': '#111111',
        'charcoal-light': '#1A1A1A',
        'charcoal-border': '#262626',
        'warm-grey': '#F5F4F2',
        'warm-grey-dark': '#E6E4E0',
        'slate-muted': '#5A5A5A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(17, 17, 17, 0.06)',
        'card-hover': '0 16px 40px -8px rgba(17, 17, 17, 0.12)',
        'copper': '0 10px 30px -6px rgba(166, 61, 43, 0.28)',
      },
    },
  },
  plugins: [],
}
