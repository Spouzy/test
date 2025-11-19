import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Professional tourism brand colors
        brand: {
          50: '#faf5f0',
          100: '#f4e6d6',
          200: '#e8ccab',
          300: '#daa972',
          400: '#cc8744',
          500: '#c17339',
          600: '#a8572d',
          700: '#8b4528',
          800: '#723927',
          900: '#5e3123',
          950: '#341810',
        },
        primary: {
          50: '#fef7f3',
          100: '#fdede4',
          200: '#fad8c8',
          300: '#f5b89f',
          400: '#ee8d69',
          500: '#e66a3c',
          600: '#d35028',
          700: '#b03c1f',
          800: '#8e331f',
          900: '#742d1e',
          950: '#3f150d',
        },
        sand: {
          50: '#f9f7f4',
          100: '#f1ebe3',
          200: '#e3d6c6',
          300: '#cfbaa1',
          400: '#b99b7b',
          500: '#a98260',
          600: '#9c7054',
          700: '#825c47',
          800: '#6b4d3e',
          900: '#584135',
          950: '#2f221c',
        },
        ocean: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#b9e6fe',
          300: '#7cd3fd',
          400: '#36bffa',
          500: '#0ba6eb',
          600: '#0086c9',
          700: '#016ba3',
          800: '#065a86',
          900: '#0b4b6f',
          950: '#07304a',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Crimson Pro', 'Playfair Display', 'Georgia', 'serif'],
        serif: ['Crimson Pro', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-lg': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['3.75rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-sm': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
      },
      spacing: {
        '18': '4.5rem',
        '112': '28rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 10px 40px rgba(0, 0, 0, 0.1)',
        'luxury': '0 20px 60px rgba(0, 0, 0, 0.12)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'luxury-gradient': 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
} satisfies Config;
