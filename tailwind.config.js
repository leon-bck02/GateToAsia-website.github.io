/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#100b08',
        ember: '#8f1e16',
        lacquer: '#4f0e0b',
        gold: '#d8ad5d',
        cream: '#f8ecd6',
        rice: '#fff8ec',
      },
      fontFamily: {
        display: [
          'Noto Serif SC',
          'Songti SC',
          'STSong',
          'Yu Mincho',
          'Hiragino Mincho ProN',
          'Georgia',
          'serif',
        ],
        sans: [
          'Noto Sans',
          'Avenir Next',
          'Segoe UI',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(216, 173, 93, 0.16)',
      },
      backgroundImage: {
        'radial-warm':
          'radial-gradient(circle at top left, rgba(216, 173, 93, 0.16), transparent 34%), radial-gradient(circle at 80% 20%, rgba(143, 30, 22, 0.14), transparent 28%)',
      },
    },
  },
  plugins: [],
};
