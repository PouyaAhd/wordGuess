/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        correct: '#6aaa64',
        present: '#c9b458',
        absent: '#787c7e',
        tile: '#ffffff',
        'tile-filled': '#ffffff',
        'bg-main': '#f5e6d3',
        'key-bg': '#d3c4ae',
        'key-text': '#1a1a1b',
      },
      fontFamily: {
        persian: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
      },
      keyframes: {
        flip: {
          '0%': { transform: 'rotateX(0deg)' },
          '50%': { transform: 'rotateX(-90deg)' },
          '100%': { transform: 'rotateX(0deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 50%, 90%': { transform: 'translateX(-6px)' },
          '30%, 70%': { transform: 'translateX(6px)' },
        },
        bounce_in: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
        pop: {
          '0%': { transform: 'scale(0.95)' },
          '50%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        win_dance: {
          '0%, 100%': { transform: 'translateY(0)' },
          '25%': { transform: 'translateY(-10px)' },
          '75%': { transform: 'translateY(-5px)' },
        },
        fade_in: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slide_up: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        flip: 'flip 0.5s ease-in-out forwards',
        shake: 'shake 0.5s ease-in-out',
        bounce_in: 'bounce_in 0.1s ease-in-out',
        pop: 'pop 0.1s ease-in-out',
        win_dance: 'win_dance 0.6s ease-in-out',
        fade_in: 'fade_in 0.3s ease-out forwards',
        slide_up: 'slide_up 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
