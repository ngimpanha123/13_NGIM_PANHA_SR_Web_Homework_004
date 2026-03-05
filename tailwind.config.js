/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
          sans: ['Poppins', 'sans-serif'],
      },
      colors: {
          appBg: '#c1f3f9',
          brandPurple: '#6b21a8',
          textDark: '#111827',
          brandCyan: '#22d3ee',
          brandOrange: '#fbbf24',
          priHigh: '#ef4444',
          priMed: '#f59e0b',
          priLow: '#10b981',
      }
    },
  },
  plugins: [],
}

