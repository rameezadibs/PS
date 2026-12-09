/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-canvas)',
        surface: 'var(--color-surface)',
        'surface-muted': 'var(--color-surface-muted)',
        ink: 'var(--color-ink)',
        'ink-secondary': 'var(--color-ink-secondary)',
        'ink-muted': 'var(--color-ink-muted)',
        obsidian: 'var(--color-obsidian)',
        'obsidian-elevated': 'var(--color-obsidian-elevated)',
        accent: 'var(--color-accent)',
        'accent-hover': 'var(--color-accent-hover)',
        brass: 'var(--color-brass)',
        plum: 'var(--color-plum)',
        'plum-deep': 'var(--color-plum-deep)',
        royal: 'var(--color-royal)',
        'contact-royal': 'var(--color-contact-royal)',
        'contact-plum': 'var(--color-contact-plum)',
        'contact-charcoal': 'var(--color-contact-charcoal)',
        'contact-ivory': 'var(--color-contact-ivory)',
        'contact-lilac': 'var(--color-contact-lilac)',
        'grid-line': 'var(--color-grid-line)',
        'grid-line-dark': 'var(--color-grid-line-dark)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        manrope: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        architectural: '-0.035em',
        telemetry: '0.14em',
      },
      transitionTimingFunction: {
        precision: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
