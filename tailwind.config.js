/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#140F0A', // Warm dark brown
        'background-darker': '#0C0906', // Deeper brown for contrast
        'background-card': '#1A130D', // Slightly lighter brown for cards
        primary: '#EAC27A', // The specific yellow/gold from the screenshots
        secondary: '#FFFFFF', // Crisp white text
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
