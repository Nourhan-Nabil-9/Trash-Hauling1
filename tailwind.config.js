/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        mainColor: '#0C1E49',
        'danger-soft': '#fef2f2',
        'danger-subtle': '#fee2e2',
        'fg-danger-strong': '#991b1b',
      },
      borderRadius: {
        base: '0.5rem',
      },
    },
  },
  plugins: [],
};
