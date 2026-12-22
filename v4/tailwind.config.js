/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        'background-warm': 'var(--background-warm)',
        foreground: 'var(--foreground)',
        'foreground-soft': 'var(--foreground-soft)',
        muted: 'var(--muted)',
        'muted-bg': 'var(--muted-bg)',
        border: 'var(--border)',
        'card-meta': 'var(--card-meta)',
        accent: 'var(--accent)',
        'accent-soft': 'var(--accent-soft)',
        'accent-light': 'var(--accent-light)',
        'accent-ink': 'var(--accent-ink)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
}
