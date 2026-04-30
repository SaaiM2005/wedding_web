/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4A853',
          light: '#F0C878',
          dark: '#A07830',
        },
        rose: {
          blush: '#F9D5D3',
          deep: '#D4687A',
          soft: '#F2B5C0',
        },
        cream: '#FDF6EC',
        ivory: '#FAF3E0',
        warm: '#F5E6D3',
        maroon: '#7B1F3A',
        sage: '#8FA882',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Serif Devanagari"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4A853, #F0C878, #A07830)',
        'blush-gradient': 'linear-gradient(135deg, #F9D5D3, #F2B5C0, #D4687A)',
        'warm-gradient': 'linear-gradient(180deg, #FDF6EC 0%, #F5E6D3 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'scratch': 'scratch 0.1s ease',
        'particle': 'particle 1.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%, 100%': { textShadow: '0 0 10px rgba(212,168,83,0.3)' },
          '50%': { textShadow: '0 0 30px rgba(212,168,83,0.8), 0 0 60px rgba(212,168,83,0.4)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 30px rgba(212,168,83,0.3)',
        'soft': '0 4px 20px rgba(0,0,0,0.08)',
        'inner-gold': 'inset 0 2px 10px rgba(212,168,83,0.2)',
      },
    },
  },
  plugins: [],
};
