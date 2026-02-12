/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A6741', // Sage Green
        secondary: '#F5F2EA', // Sand/Cream
        accent: '#C18C5D', // Terracotta
        text: '#2D3748', // Dark Gray
        lilac: { // Keeping strictly for reference or removing? Prompt says "Replace". I will remove it.
            // But maybe keep a neutral gray for borders etc.
            100: '#E2E8F0',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
