/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0C0E',
        graphite: '#121519',
        panel: '#1A1F24',
        bone: '#F4F4EF',
        steel: '#B9BFC6',
        signal: '#E8A33D',
        signaldeep: '#C9821F',
        line: '#2B3138',
        paper: '#ECECE4',
        ink: '#101315',
        mutedink: '#4A5058',
      },
      fontFamily: {
        display: ['Jost', 'Arial Narrow', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
