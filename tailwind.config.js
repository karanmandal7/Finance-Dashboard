/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 30px -15px rgba(15, 23, 42, 0.25)',
      },
      backgroundImage: {
        'dashboard-gradient': 'linear-gradient(135deg, rgba(59,130,246,0.14), rgba(168,85,247,0.12), rgba(16,185,129,0.10))',
      },
    },
  },
  plugins: [],
}
