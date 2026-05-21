// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#09090b',
        premiumPurple: '#a855f7',
        premiumBlue: '#3b82f6',
        premiumCyan: '#06b6d4',
      },
      boxShadow: {
        neonPurple: '0 0 20px rgba(168, 85, 247, 0.4)',
        neonCyan: '0 0 20px rgba(6, 182, 212, 0.4)',
      }
    },
  },
  plugins: [],
}
