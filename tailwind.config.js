/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          ivory: '#FAF8F5',
          cream: '#F4EFE6',
          sand: '#E6DCСE',
          beige: '#EFE8DD',
          taupe: '#8C7E72',
          brass: '#C8A97E',
          gold: '#B38F5A',
          walnut: '#38281E',
          walnutDark: '#2B1D15',
          espresso: '#1A130E',
          charcoal: '#15100D',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(56, 40, 30, 0.08), 0 4px 6px -2px rgba(56, 40, 30, 0.03)',
        'luxury-hover': '0 20px 40px -15px rgba(56, 40, 30, 0.16), 0 6px 12px -3px rgba(56, 40, 30, 0.06)',
        'luxury-gold': '0 12px 30px -8px rgba(200, 169, 126, 0.25)',
      },
      screens: {
        '2xl': '1600px',
        '3xl': '1800px',
      }
    },
  },
  plugins: [],
};
