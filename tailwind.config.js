/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '640px',   // Mobile landscape / Small tablet
      md: '768px',   // Tablet
      lg: '1024px',  // Desktop
      xl: '1280px',  // Large desktop
      '2xl': '1536px', // Full HD
    },
    extend: {
      colors: {
        // Figma design tokens
        gray: {
          DEFAULT: '#F9FAFF',
          1: '#333333',
          3: '#828282',
        },
        brand: {
          yellow: '#FDC435',
        },
        font: {
          'high-emphasis': '#25282B',
          'medium-emphasis': '#828282',
          high: '#25282B',
        },
        stroke: {
          DEFAULT: '#E8ECF4',
        },
        line: '#25282B',
      },
      fontFamily: {
        comfortaa: ['Comfortaa', 'sans-serif'],
        raleway: ['Raleway', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
        nunito: ['Nunito', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      fontSize: {
        'body-18': ['18px', { lineHeight: '1.56' }],
        'body-24': ['24px', { lineHeight: '1.5' }],
        'title-h1': ['64px', { lineHeight: '1.2' }],
        'title-h2': ['48px', { lineHeight: '1.5' }],
        'project-name': ['40px', { lineHeight: '1.5' }],
        'label-16': ['16px', { lineHeight: '1.36' }],
        'subtitle-20': ['20px', { lineHeight: '1.36' }],
      },
      boxShadow: {
        project: '0px 6px 64px 0px rgba(112, 144, 176, 0.1)',
      },
    },
  },
  plugins: [],
};
