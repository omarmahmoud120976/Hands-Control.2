/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#00f2ff',
        'neon-purple': '#9d00ff',
        'neon-cyan': '#00ffff',
        'dark-bg': '#0a0e27',
        'dark-secondary': '#1a1f3a',
      },
      fontFamily: {
        'mono': ['Courier New', 'monospace'],
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 242, 255, 0.5)',
        'neon-purple': '0 0 20px rgba(157, 0, 255, 0.5)',
      },
    },
  },
  plugins: [],
}
