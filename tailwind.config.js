// tailwind.config.js
// ─────────────────────────────────────────────────────────────────────────────
// NativeWind v4 / Tailwind CSS v3 configuration.
//
// Design Token System:
//   All semantic colors are defined as CSS custom properties (variables) that
//   map to concrete palette values. This allows you to:
//     • Swap the entire color theme in one place
//     • Support dark mode automatically via `dark:` variants
//     • Keep utility classes semantic (e.g., `bg-primary` instead of `bg-blue-500`)
//
// Usage in components:
//   <View className="bg-background">
//   <Text className="text-foreground dark:text-foreground-dark">Hello</Text>
//   <View className="bg-primary/20 backdrop-blur-md">  ← glassmorphism ready
// ─────────────────────────────────────────────────────────────────────────────

/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind v4: point to all files that use className
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],

  // Enable class-based dark mode (controlled by our ThemeProvider)
  darkMode: 'class',

  presets: [require('nativewind/preset')],

  theme: {
    extend: {
      /* ────────────────────────────────────────────────────────────────────
         SEMANTIC COLOR SYSTEM
         All colors reference CSS variables injected by global.css.
         Add `dark:` variants in global.css to swap palette for dark mode.
      ──────────────────────────────────────────────────────────────────── */
      colors: {
        // ── Background layers ──────────────────────────────────────────
        background: 'var(--color-background)',
        surface:    'var(--color-surface)',
        overlay:    'var(--color-overlay)',

        // ── Text hierarchy ─────────────────────────────────────────────
        foreground: {
          DEFAULT: 'var(--color-foreground)',
          muted:   'var(--color-foreground-muted)',
          subtle:  'var(--color-foreground-subtle)',
        },

        // ── Brand / Primary ────────────────────────────────────────────
        primary: {
          DEFAULT:    'var(--color-primary)',
          foreground: 'var(--color-primary-foreground)',
          muted:      'var(--color-primary-muted)',
        },

        // ── Secondary ─────────────────────────────────────────────────
        secondary: {
          DEFAULT:    'var(--color-secondary)',
          foreground: 'var(--color-secondary-foreground)',
        },

        // ── Accent ────────────────────────────────────────────────────
        accent: {
          DEFAULT:    'var(--color-accent)',
          foreground: 'var(--color-accent-foreground)',
        },

        // ── Semantic states ───────────────────────────────────────────
        destructive: {
          DEFAULT:    'var(--color-destructive)',
          foreground: 'var(--color-destructive-foreground)',
        },
        success: {
          DEFAULT:    'var(--color-success)',
          foreground: 'var(--color-success-foreground)',
        },
        warning: {
          DEFAULT:    'var(--color-warning)',
          foreground: 'var(--color-warning-foreground)',
        },

        // ── Borders & Dividers ────────────────────────────────────────
        border:  'var(--color-border)',
        ring:    'var(--color-ring)',
      },

      /* ────────────────────────────────────────────────────────────────────
         TYPOGRAPHY SCALE
      ──────────────────────────────────────────────────────────────────── */
      fontFamily: {
        sans:  ['Inter_400Regular', 'System'],
        semibold: ['Inter_600SemiBold', 'System'],
        bold:  ['Inter_700Bold', 'System'],
        mono:  ['SpaceMono_400Regular', 'monospace'],
      },

      fontSize: {
        'display': ['36px', { lineHeight: '44px', letterSpacing: '-0.02em' }],
        'h1':      ['30px', { lineHeight: '38px', letterSpacing: '-0.01em' }],
        'h2':      ['24px', { lineHeight: '32px' }],
        'h3':      ['20px', { lineHeight: '28px' }],
        'h4':      ['18px', { lineHeight: '26px' }],
        'body-lg': ['17px', { lineHeight: '26px' }],
        'body':    ['15px', { lineHeight: '24px' }],
        'body-sm': ['13px', { lineHeight: '20px' }],
        'caption': ['12px', { lineHeight: '18px' }],
        'label':   ['11px', { lineHeight: '16px', letterSpacing: '0.05em' }],
      },

      /* ────────────────────────────────────────────────────────────────────
         SPACING & BORDER RADIUS
      ──────────────────────────────────────────────────────────────────── */
      borderRadius: {
        'xs':  '4px',
        'sm':  '8px',
        'md':  '12px',
        'lg':  '16px',
        'xl':  '20px',
        '2xl': '24px',
        '3xl': '32px',
      },

      /* ────────────────────────────────────────────────────────────────────
         BLUR UTILITIES (glassmorphism support)
      ──────────────────────────────────────────────────────────────────── */
      backdropBlur: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
    },
  },

  plugins: [],
};
