/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF7F0',
        'paper-warm': '#F5EFE3',
        ink: '#1A1D21',
        'ink-soft': '#3E4247',
        'ink-muted': '#6F726C',
        sky: '#A8D5E4',
        'sky-soft': '#D8EEF6',
        butter: '#FAE9A0',
        'butter-bright': '#F6D33D',
        blush: '#F7ECE7',
        pink: '#F2C6DC',
        'pink-deep': '#D97DA9',
        sage: '#CFE7D3',
        'forest': '#1D7D4E',
        coral: '#E97A50',
        'coral-soft': '#FBE4DB',
      },
      fontFamily: {
        display: ['"Shrikhand"', 'serif'],
        hand: ['"Patrick Hand"', '"Fredoka"', 'cursive'],
        ui: ['"Fredoka"', '"Noto Sans Tamil"', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'sans-serif'],
      },
      boxShadow: {
        scrap: '3px 4px 0px #1A1D21',
        'scrap-sm': '2px 2px 0px #1A1D21',
        polaroid: '0 8px 20px -4px rgba(26, 29, 33, 0.14)',
      },
    },
  },
  plugins: [],
};
