/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // High quality dark colors for premium design
        dark: {
          bg: '#0B0F19',
          card: '#151D30',
          border: '#223150',
          hover: '#1F2B48'
        }
      }
    },
  },
  plugins: [],
}
