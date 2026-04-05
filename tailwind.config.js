/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      animation: {
        fadeIn: "fadeIn 0.4s ease-in-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { 
            opacity: "0" 
          },
          "100%": { 
            opacity: "1" 
          },
        },
      },
      colors: {
        primary: "rgb(99 102 241)", // indigo-500
        primaryDark: "rgb(79 70 229)", // indigo-600
        secondary: "rgb(168 85 247)", // purple-500
        success: "rgb(16 185 129)", // emerald-500
        danger: "rgb(244 63 94)", // rose-500
        warning: "rgb(245 158 11)", // amber-500
        surface: "rgb(255 255 255)", 
        surfaceDark: "rgb(30 41 59)", // slate-800
      },
    },
  },
  plugins: [],
  darkMode: "class",
}
