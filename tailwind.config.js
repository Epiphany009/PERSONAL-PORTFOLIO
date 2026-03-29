/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        cyan: 'var(--color-cyan)',
        orange: 'var(--color-orange)',
        lime: 'var(--color-lime)',
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        textPrimary: 'var(--color-text-primary)',
        textSecondary: 'var(--color-text-secondary)',
        border: 'var(--color-border)',
        bg: 'var(--color-background)',
        muted: 'var(--color-text-secondary)',
        line: 'var(--color-border)',
        text: 'var(--color-text-primary)',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 14px 34px rgba(2, 6, 23, 0.38)',
        glow: '0 0 0 1px rgba(59, 130, 246, 0.3), 0 16px 34px rgba(37, 99, 235, 0.24), 0 6px 18px rgba(99, 102, 241, 0.2)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.2) 1px, transparent 0)',
        primaryGradient: 'linear-gradient(135deg, #3B82F6, #6366F1)',
        accentGradient: 'linear-gradient(135deg, #1D4ED8, #3B82F6)',
        highlightGradient: 'linear-gradient(135deg, #4F46E5, #6366F1)',
      },
    },
  },
  plugins: [],
};
