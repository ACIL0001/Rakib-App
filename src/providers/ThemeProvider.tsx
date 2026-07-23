/**
 * src/providers/ThemeProvider.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Theme Provider — bridges Zustand theme state with NativeWind's colorScheme.
 *
 * COMPATIBLE WITH:
 *   - nativewind@4.2.x (useColorScheme hook API unchanged)
 *   - react@19 (createContext, useMemo, useEffect unchanged)
 *   - zustand@5.0.x
 *
 * HOW IT WORKS:
 *   1. Reads `theme` from useThemeStore (persisted preference)
 *   2. Reads the device color scheme (for 'system' mode)
 *   3. Resolves effective theme: 'light' | 'dark'
 *   4. Calls NativeWind setColorScheme() → activates dark: Tailwind classes
 *   5. Exposes colors object for non-NativeWind inline styles
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useColorScheme as useDeviceColorScheme } from 'react-native';

import { useColorScheme } from 'nativewind';

import { Colors, type ColorTheme } from '@/constants';
import { useThemeStore, type ThemeMode } from '@/store';

// ── Context ────────────────────────────────────────────────────────────────

export interface ThemeContextValue {
  /** Resolved color scheme — always 'light' or 'dark', never 'system' */
  colorTheme:  'light' | 'dark';
  /** Raw user preference stored in Zustand (may be 'system') */
  preference:  ThemeMode;
  /** Pre-resolved semantic color tokens for the active theme */
  colors:      ColorTheme;
  /** Toggle between light ↔ dark */
  toggleTheme: () => void;
  /** Set an explicit theme mode */
  setTheme:    (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ── Provider ───────────────────────────────────────────────────────────────

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const rawScheme  = useDeviceColorScheme();
  // RN useColorScheme can return null | 'light' | 'dark' | 'unspecified'
  // Normalise: treat null/'unspecified' as 'light'
  const deviceScheme: 'light' | 'dark' =
    rawScheme === 'dark' ? 'dark' : 'light';
  const { theme, toggleTheme, setTheme } = useThemeStore();

  // NativeWind v4: useColorScheme returns setColorScheme imperative setter
  const { setColorScheme } = useColorScheme();

  // Resolve 'system' → actual OS preference
  const colorTheme: 'light' | 'dark' = useMemo(
    () => (theme === 'system' ? deviceScheme : theme),
    [theme, deviceScheme]
  );

  // Keep NativeWind colorScheme in sync whenever resolved theme changes
  useEffect(() => {
    setColorScheme(colorTheme);
  }, [colorTheme, setColorScheme]);

  const colors = Colors[colorTheme];

  const value = useMemo<ThemeContextValue>(
    () => ({ colorTheme, preference: theme, colors, toggleTheme, setTheme }),
    [colorTheme, theme, colors, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext must be used within a <ThemeProvider>');
  }
  return ctx;
}
