/** @type {import('tailwindcss').Config} */
// De vormgeving staat in src/style.css; Tailwind levert hier alleen de reset (preflight).
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: { extend: {} },
  plugins: [],
}
