/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Outfit Variable"', 'Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        holiday: {
          red: '#C41E3A',
          green: '#165B33',
        },
        // Night-sky palette taken from the share image and logo.
        night: {
          DEFAULT: '#141A2A',
          raised: '#1E2639',
        },
        candle: '#FFCB3D',
        parchment: '#F5F2EA',
        haze: '#D5D9E5',
        mist: '#B9C0D2',
        coral: '#F5A08E',
        brick: '#A93B28',
        paper: '#F6EFE4',
        ink: '#1B2233',
        bark: '#5A4A3C',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
