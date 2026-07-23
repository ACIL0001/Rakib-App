/**
 * src/constants/layout.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Layout constants: spacing scale, border radii, shadows, and screen utilities.
 *
 * USAGE:
 *   import { Spacing, Radius, Shadow } from '@/constants';
 *   padding: Spacing[4]          // 16
 *   borderRadius: Radius.md      // 12
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { Dimensions, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/** Screen dimensions */
export const Screen = {
  width:    SCREEN_WIDTH,
  height:   SCREEN_HEIGHT,
  isSmall:  SCREEN_WIDTH < 375,
  isMedium: SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 428,
  isLarge:  SCREEN_WIDTH >= 428,
} as const;

/**
 * Base-8 spacing scale.
 * Usage: Spacing[2] === 8, Spacing[4] === 16, etc.
 */
export const Spacing = {
  0.5: 2,
  1:   4,
  1.5: 6,
  2:   8,
  3:   12,
  4:   16,
  5:   20,
  6:   24,
  7:   28,
  8:   32,
  10:  40,
  12:  48,
  14:  56,
  16:  64,
  20:  80,
  24:  96,
} as const;

/** Border radius scale */
export const Radius = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

/** Elevation/shadow presets per platform */
export const Shadow = {
  sm: Platform.select({
    ios: {
      shadowColor:   '#000',
      shadowOffset:  { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius:  2,
    },
    android: { elevation: 2 },
  }),
  md: Platform.select({
    ios: {
      shadowColor:   '#000',
      shadowOffset:  { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius:  8,
    },
    android: { elevation: 4 },
  }),
  lg: Platform.select({
    ios: {
      shadowColor:   '#000',
      shadowOffset:  { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius:  16,
    },
    android: { elevation: 8 },
  }),
} as const;

/** Bottom tab bar height (accounting for safe area) */
export const TAB_BAR_HEIGHT = Platform.OS === 'ios' ? 83 : 60;

/** Common z-index layers */
export const ZIndex = {
  base:    0,
  raised:  10,
  dropdown: 100,
  modal:   200,
  toast:   300,
  overlay: 400,
} as const;
