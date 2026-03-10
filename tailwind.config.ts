import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#f0faf8',
          100: '#d0f0ea',
          200: '#a3e0d5',
          300: '#6ec9ba',
          400: '#3fad9c',
          500: '#2a9082',
          600: '#1e7268',
          700: '#1a5c54',
          800: '#174a44',
          900: '#153d38',
          DEFAULT: '#2C7873',
        },
        brand: {
          teal: '#2C7873',
          'teal-dark': '#1e5c59',
          'teal-light': '#3a9e99',
          black: '#1a1a1a',
          gray: '#6b7280',
          'light-gray': '#f5f5f5',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
