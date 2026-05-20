/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // The Deep Dark Canvas
        background: '#0a0a0a',
        card: 'rgba(255, 255, 255, 0.03)',
        'card-border': 'rgba(255, 255, 255, 0.1)',
        
        // Typography
        'text-main': '#f3f4f6',
        'text-muted': '#9ca3af',

        // Your Primary Accent Color (Choose one: Emerald, Neon Blue, or Purple)
        // I've set it to the FairShare Emerald Green for now
        primary: '#4a8b5e', 
        'primary-hover': '#3b714b',
      },
    },
  },
  plugins: [],
}