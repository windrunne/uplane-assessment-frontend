/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Clash Display', 'system-ui', 'sans-serif'],
        body: ['Satoshi', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
          950: '#0a1929',
        },
        coral: {
          400: '#ff8a80',
          500: '#ff5252',
          600: '#ff1744',
        },
        mint: {
          400: '#69f0ae',
          500: '#00e676',
          600: '#00c853',
        },
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient': 
          'radial-gradient(at 40% 20%, hsla(280,80%,50%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,80%,50%,0.25) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,80%,50%,0.2) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(240,80%,50%,0.25) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(22,80%,50%,0.2) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
};
