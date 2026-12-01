/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#F5F2EC',
        warm: '#F0E9E1',
        'warm-alt': '#F0E7DD',
        navy: '#131D2E',
        'brand-navy': '#082D56',
        accent: '#CE6837',
        'accent-bright': '#FF7A28',
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(19, 29, 46, 0.06)',
        'soft-lg': '0 20px 50px rgba(19, 29, 46, 0.12)',
      },
    },
  },
  plugins: [],
};
