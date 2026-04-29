/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05070b',
          900: '#0a0f1a',
          800: '#111a2b',
          700: '#1b2740'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,.06), 0 20px 80px rgba(59,130,246,.25)'
      }
    },
  },
  plugins: [],
}
