/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        terminal: "#0a0a0f",
        terminalLight: "#12121a",
        terminalBorder: "#1e1e2e",
        accentBlue: "#7dd3fc",
        neonBlue: "#00d4ff",
        neonPurple: "#a855f7",
        dimText: "#8892a4",
        brightText: "#e2e8f0",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
