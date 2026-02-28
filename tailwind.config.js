/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        Gabarito: ['Gabarito', 'serif'],
        Urbanist: ['Urbanist', 'sans-serif'],
        Fira: ['Fira Sans', 'sans-serif'],
        Inter: ['Inter', 'sans-serif'],
        Raleway: ['Raleway', 'sans-serif'],
        Open: ['Open Sans', 'sans-serif'],
      },
      colors: {
        accent: 'var(--accent-color)',
        primary: 'var(--bg-primary)',
        secondary: 'var(--bg-secondary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'border-color': 'var(--border-color)',
        greenTheme: {
          light: '#FCFCFC',
          DEFAULT: '#3E9B4F',
          dark: '#007A3E',
        },
        textColor: {
          default: '#202020',
        }
      },
      animation: {
        slide: 'slide 20s linear infinite',
      },
      keyframes: {
        slide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
}

