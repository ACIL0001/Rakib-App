/**
 * src/hooks/useTheme.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Convenience hook that re-exports ThemeContext values.
 *
 * This thin wrapper exists so components can import from '@/hooks' instead of
 * '@/providers/ThemeProvider', keeping the component API clean and decoupled
 * from provider internals.
 *
 * USAGE:
 *   const { colorTheme, colors, toggleTheme } = useTheme();
 *
 *   // Access semantic color tokens without NativeWind:
 *   <View style={{ backgroundColor: colors.background }}>
 *
 *   // Or rely on NativeWind className (preferred):
 *   <View className="bg-background dark:bg-background">
 * ─────────────────────────────────────────────────────────────────────────────
 */

export { useThemeContext as useTheme } from '@/providers/ThemeProvider';
