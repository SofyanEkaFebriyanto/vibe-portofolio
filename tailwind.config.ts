import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{md,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(var(--bg))',
        surface: 'hsl(var(--surface))',
        card: 'hsl(var(--card))',
        text: 'hsl(var(--text))',
        muted: 'hsl(var(--muted))',
        accent: 'hsl(var(--accent))',
        accentText: 'hsl(var(--accent-text))',
        border: 'hsl(var(--border))',
        borderStrong: 'hsl(var(--border-strong))',
        success: 'hsl(var(--success))',
        danger: 'hsl(var(--danger))',
        info: 'hsl(var(--info))'
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'serif'],
        mono: ['var(--font-mono)', 'monospace']
      },
      borderRadius: {
        control: '8px',
        card: '12px',
        panel: '20px'
      },
      boxShadow: {
        panel:
          '0 24px 48px -24px hsl(var(--text) / 0.35), 0 8px 16px -12px hsl(var(--text) / 0.22)'
      },
      transitionDuration: {
        fast: '120ms',
        base: '200ms',
        slow: '320ms',
        reveal: '480ms'
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
