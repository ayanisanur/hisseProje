/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html"],
  theme: {
    extend: {
        fontFamily: {
        'custom-sans': [
          'Segoe', 
          '"Segoe UI"', 
          '"DejaVu Sans"', 
          '"Trebuchet MS"', 
          'Verdana', 
          'sans-serif'
        ],
      },
    },
  },
  plugins: [],
}