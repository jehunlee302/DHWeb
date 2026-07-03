import type { Config } from 'tailwindcss';

// Colors map to CSS variables defined in globals.css (:root / .dark).
// The user's future color guide plugs in there — components never hardcode hex.
export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        fg: 'var(--color-fg)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        accent: 'var(--color-accent)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: 'var(--content-max)',
      },
    },
  },
  plugins: [],
} satisfies Config;
