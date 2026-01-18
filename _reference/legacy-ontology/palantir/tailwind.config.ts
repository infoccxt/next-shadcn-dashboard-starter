import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        brand: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          300: 'hsl(var(--primary-soft))',
          700: 'hsl(var(--primary-strong))'
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar))',
          foreground: 'hsl(var(--sidebar-foreground))',
          muted: 'hsl(var(--sidebar-muted))',
          border: 'hsl(var(--sidebar-border))',
          accent: 'hsl(var(--sidebar-accent))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        base: '0 1px 3px 0 rgba(15, 23, 42, 0.08), 0 1px 2px -1px rgba(15, 23, 42, 0.08)',
        md: '0 6px 10px -4px rgba(15, 23, 42, 0.12), 0 4px 6px -4px rgba(15, 23, 42, 0.1)',
        lg: '0 12px 16px -8px rgba(15, 23, 42, 0.18), 0 8px 12px -6px rgba(15, 23, 42, 0.16)',
        xl: '0 20px 24px -12px rgba(15, 23, 42, 0.22), 0 10px 14px -10px rgba(15, 23, 42, 0.16)',
        '2xl': '0 32px 48px -20px rgba(15, 23, 42, 0.3)',
        card: '0 8px 18px -12px rgba(15, 23, 42, 0.18)',
        'card-hover': '0 16px 30px -16px rgba(15, 23, 42, 0.24)',
        subtle: '0 1px 3px 0 rgba(15, 23, 42, 0.08)',
        elevated: '0 24px 40px -22px rgba(15, 23, 42, 0.28)'
      },
      spacing: {
        'page-gutter': '1.5rem',
        'section-gutter': '1.5rem'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'heading-1': [
          '2rem',
          {
            lineHeight: '2.5rem',
            fontWeight: '700',
            letterSpacing: '-0.025em'
          }
        ],
        'heading-2': [
          '1.5rem',
          {
            lineHeight: '2rem',
            fontWeight: '600',
            letterSpacing: '-0.025em'
          }
        ],
        'heading-3': [
          '1.25rem',
          {
            lineHeight: '1.75rem',
            fontWeight: '600',
            letterSpacing: '-0.01em'
          }
        ],
        'heading-4': [
          '1.125rem',
          {
            lineHeight: '1.5rem',
            fontWeight: '600',
            letterSpacing: '-0.01em'
          }
        ],
        'page-title': [
          '1.125rem',
          {
            lineHeight: '1.5rem',
            fontWeight: '600'
          }
        ],
        'page-subtitle': [
          '0.875rem',
          {
            lineHeight: '1.25rem',
            fontWeight: '400'
          }
        ],
        'body-lg': [
          '1rem',
          {
            lineHeight: '1.5rem',
            fontWeight: '400'
          }
        ],
        'body-md': [
          '0.875rem',
          {
            lineHeight: '1.25rem',
            fontWeight: '400'
          }
        ],
        'body-sm': [
          '0.75rem',
          {
            lineHeight: '1rem',
            fontWeight: '400'
          }
        ],
        caption: [
          '0.625rem',
          {
            lineHeight: '0.875rem',
            fontWeight: '400'
          }
        ],
        label: [
          '0.75rem',
          {
            lineHeight: '1rem',
            fontWeight: '500'
          }
        ]
      }
    }
  },
  plugins: []
};

export default config;
