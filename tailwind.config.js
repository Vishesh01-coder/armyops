/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'army-olive': 'var(--army-olive)',
        'army-dark': 'var(--army-dark)',
        'army-sand': 'var(--army-sand)',
        'army-gray': 'var(--army-gray)',
        'card-bg': 'var(--card-bg)',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      backgroundImage: {
        'camo-pattern': "url('https://www.transparenttextures.com/patterns/camo-field.png')",
      }
    },
  },
  plugins: [],
}
