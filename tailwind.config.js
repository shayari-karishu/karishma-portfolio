/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Open Sans', 'system-ui', 'sans-serif']
      },
      colors: {
        primary: {
          500: '#8b5cf6' // purple
        },
        accent: {
          500: '#fb923c' // orange
        }
      }
    },
  },
  plugins: [],
};
