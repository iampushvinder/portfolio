/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: '#22d3ee',
        accent: '#a78bfa',
      },
      boxShadow: {
        neon: '0 0 20px rgba(34, 211, 238, 0.3)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(167,139,250,0.15) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
