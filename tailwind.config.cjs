/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        gray: { 50: '#f0ebdf', 100: '#e9e4d7', 200: '#d3d1c4', 300: '#bcbfb1', 400: '#a6b0a7', 500: '#626f65', 600: '#4b6054', 700: '#3b5146', 800: '#385044', 900: '#172b28', 950: '#112522' },
        blue: { 100: '#e7dfce', 200: '#c9c7b9', 300: '#e8c7a4', 400: '#ffc38d', 500: '#eac79c', 600: '#285344', 700: '#244b3e', 800: '#1e4035', 900: '#19382e' },
        indigo: { 100: '#e7dfce', 200: '#c9c7b9', 300: '#e8c7a4', 400: '#ffc38d', 500: '#c58c60', 900: '#233b32' },
        // Light mode
        'light-bg': '#ffffff',
        'light-text': '#1a1a1a',
        // Dark mode
        'dark-bg': '#1a1a1a',
        'dark-text': '#ffffff',
        // Accent
        'accent': '#2563eb',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}

