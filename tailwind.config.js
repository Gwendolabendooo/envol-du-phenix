/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  darkMode: 'class', // Enable dark mode support
  theme: {
    extend: {
      // Enhanced color palette for light and dark themes
      colors: {
        phoenix: {
          primary: '#FF6B35',
          secondary: '#F7931E', 
          accent: '#FFE66D',
          dark: '#2D1B69',
          light: '#FFEAA7'
        },
        // Theme-aware colors
        background: {
          light: '#FFFFFF',
          dark: '#0D1117',
        },
        surface: {
          light: '#F8F9FA',
          dark: '#161B22',
        },
        text: {
          light: '#2D1B69',
          dark: '#F0F6FC',
        }
      },
      // Enhanced shadows for better depth
      boxShadow: {
        'phoenix': '0 4px 14px 0 rgba(255, 107, 53, 0.2)',
        'phoenix-lg': '0 10px 25px 0 rgba(255, 107, 53, 0.3)',
      },
      // Custom animations
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounce 1s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
