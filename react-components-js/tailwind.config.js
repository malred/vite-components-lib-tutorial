/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    // 使用react时
    "./src/**/*.{js,ts,jsx,tsx}",
    // 使用vue时
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    // 使用svelte时
    "./src/**/*.{svelte,js,ts,jsx,tsx}",
    'node_modules/**/dist/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}