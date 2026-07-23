/**
 * src/constants/colors.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Concrete color palette used throughout the app.
 *
 * These values mirror the CSS variables defined in global.css and are used
 * in non-NativeWind contexts (e.g., StyleSheet.create, dynamic inline styles,
 * chart libraries, etc.).
 *
 * USAGE:
 *   import { Colors } from '@/constants';
 *   const styles = StyleSheet.create({ bg: { backgroundColor: Colors.light.background } });
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Shared static palette (not theme-dependent) */
export const Palette = {
  // Violet scale
  violet50:  '#F5F3FF',
  violet100: '#EDE9FE',
  violet200: '#DDD6FE',
  violet300: '#C4B5FD',
  violet400: '#A78BFA',
  violet500: '#8B5CF6',
  violet600: '#7C3AED',
  violet700: '#6D28D9',
  violet800: '#5B21B6',
  violet900: '#4C1D95',

  // Indigo scale
  indigo400: '#818CF8',
  indigo500: '#6366F1',
  indigo600: '#4F46E5',

  // Fuchsia scale
  fuchsia400: '#E879F9',
  fuchsia500: '#D946EF',
  fuchsia600: '#C026D3',

  // Neutral (Zinc scale)
  zinc50:  '#FAFAFA',
  zinc100: '#F4F4F5',
  zinc200: '#E4E4E7',
  zinc300: '#D4D4D8',
  zinc400: '#A1A1AA',
  zinc500: '#71717A',
  zinc600: '#52525B',
  zinc700: '#3F3F46',
  zinc800: '#27272A',
  zinc900: '#18181B',
  zinc950: '#09090B',

  // Semantic
  red400:    '#F87171',
  red500:    '#EF4444',
  green400:  '#4ADE80',
  green500:  '#22C55E',
  amber400:  '#FCD34D',
  amber500:  '#F59E0B',

  // Pure
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

/** Theme-specific semantic tokens (mapped from CSS variables) */
export type ColorTheme = {
  background:          string;
  surface:             string;
  overlay:             string;
  foreground:          string;
  foregroundMuted:     string;
  foregroundSubtle:    string;
  primary:             string;
  primaryForeground:   string;
  primaryMuted:        string;
  secondary:           string;
  secondaryForeground: string;
  accent:              string;
  accentForeground:    string;
  destructive:         string;
  destructiveForeground: string;
  success:             string;
  successForeground:   string;
  warning:             string;
  warningForeground:   string;
  border:              string;
  ring:                string;
};

export const Colors: { light: ColorTheme; dark: ColorTheme } = {
  light: {
    background:            Palette.zinc50,
    surface:               Palette.white,
    overlay:               'rgba(0,0,0,0.05)',
    foreground:            Palette.zinc950,
    foregroundMuted:       Palette.zinc600,
    foregroundSubtle:      Palette.zinc400,
    primary:               Palette.violet600,
    primaryForeground:     Palette.white,
    primaryMuted:          Palette.violet100,
    secondary:             Palette.indigo500,
    secondaryForeground:   Palette.white,
    accent:                Palette.fuchsia500,
    accentForeground:      Palette.white,
    destructive:           Palette.red500,
    destructiveForeground: Palette.white,
    success:               Palette.green500,
    successForeground:     Palette.white,
    warning:               Palette.amber500,
    warningForeground:     Palette.white,
    border:                Palette.zinc200,
    ring:                  Palette.violet600,
  },
  dark: {
    background:            Palette.zinc950,
    surface:               Palette.zinc900,
    overlay:               'rgba(255,255,255,0.05)',
    foreground:            Palette.zinc50,
    foregroundMuted:       Palette.zinc400,
    foregroundSubtle:      Palette.zinc600,
    primary:               Palette.violet500,
    primaryForeground:     Palette.white,
    primaryMuted:          '#2E1065',
    secondary:             Palette.indigo400,
    secondaryForeground:   Palette.white,
    accent:                Palette.fuchsia400,
    accentForeground:      Palette.white,
    destructive:           Palette.red400,
    destructiveForeground: Palette.white,
    success:               Palette.green400,
    successForeground:     '#052E16',
    warning:               Palette.amber400,
    warningForeground:     '#451A03',
    border:                Palette.zinc800,
    ring:                  Palette.violet500,
  },
} as const;
