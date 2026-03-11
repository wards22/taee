/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: '#1e4a71',
        green: {
          brand: '#78be21',
          light: '#89c120',
        },
        cream: '#fffbe2',
      },
      fontFamily: {
        heading: ['Jost', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
        nav: ['Barlow Condensed', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
