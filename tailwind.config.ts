import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1f3a2f',
        cream: '#f7f2e8',
        beige: '#ddcfb2',
        gold: '#c7a86f',
        earth: '#5a4736'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        premium: '0 10px 35px rgba(32, 24, 16, 0.18)'
      },
      backgroundImage: {
        texture: 'radial-gradient(circle at 1px 1px, rgba(90,71,54,0.08) 1px, transparent 0)'
      }
    }
  },
  plugins: []
};

export default config;
