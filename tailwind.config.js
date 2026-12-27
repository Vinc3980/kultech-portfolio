/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#2575D5',
        'brand-blue-dark': '#0D4A8A',
        'brand-blue-deep': '#0A3366',
        'brand-blue-accent': '#1245A8',
        'brand-yellow': '#F5D442',
        'brand-yellow-dark': '#D4B820',
        'brand-yellow-light': '#FAE680',
        'brand-yellow-pill': '#F5C518',
        'brand-bg': '#F0F4FA',
        'brand-bg-alt': '#E8EDF5',
        'brand-surface': '#FFFFFF',
        'brand-border': 'rgba(26,86,219,0.1)',
        'brand-shadow': 'rgba(26,86,219,0.08)',
        'brand-sea': '#0A4D68',
        'brand-aqua': '#5FBDB0',
        'brand-midblue': '#1B6CA8',
        'brand-sea-tint': '#EBF4F8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Sora', 'sans-serif'],
      },
      boxShadow: {
        'brand-card': '0 1px 3px rgba(26,86,219,0.06), 0 4px 12px rgba(26,86,219,0.04)',
        'brand-card-hover': '0 8px 24px rgba(26,86,219,0.12), 0 2px 8px rgba(26,86,219,0.06)',
        'brand-soft': '0 2px 8px rgba(26,86,219,0.08)',
      },
    },
  },
  plugins: [],
}
