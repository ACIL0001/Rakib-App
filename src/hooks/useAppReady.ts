/**
 * src/hooks/useAppReady.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Manages app initialization sequence:
 *   1. Load custom fonts via expo-font + @expo-google-fonts
 *   2. Wait for Zustand store to rehydrate from AsyncStorage
 *   3. Hide the splash screen only after both are ready
 *
 * Compatible with:
 *   - @expo-google-fonts/inter@^0.4.x
 *   - expo-font@~57.x
 *   - expo-splash-screen@~57.x
 *
 * USAGE in root _layout.tsx:
 *   const isReady = useAppReady();
 *   if (!isReady) return null; // Splash screen is still visible
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from 'react';

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { useThemeStore } from '@/store';

// Keep the splash screen visible while we initialize
SplashScreen.preventAutoHideAsync().catch(() => {
  // Already hidden or splash screen is not configured — safe to ignore
});

/**
 * Returns `true` once:
 *   - All fonts are loaded (or failed gracefully)
 *   - The theme store has rehydrated from AsyncStorage
 *
 * Until then, the splash screen remains visible.
 */
export function useAppReady(): boolean {
  const [isReady, setIsReady] = useState(false);

  /**
   * Load fonts using expo-font's useFonts hook.
   * @expo-google-fonts packages provide font files compatible with expo-font.
   * We reference them by their npm package path directly.
   *
   * NOTE: Starting with @expo-google-fonts v0.4.x the fonts can be loaded
   * by passing the font map object from the package.
   */
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular:   require('@expo-google-fonts/inter/Inter_400Regular.ttf'),
    Inter_600SemiBold:  require('@expo-google-fonts/inter/Inter_600SemiBold.ttf'),
    Inter_700Bold:      require('@expo-google-fonts/inter/Inter_700Bold.ttf'),
    SpaceMono_400Regular: require('@expo-google-fonts/space-mono/SpaceMono_400Regular.ttf'),
  });

  // Check if Zustand has rehydrated from AsyncStorage
  const storeReady = useThemeStore((state) => state._hasHydrated);

  useEffect(() => {
    // Log font loading errors (don't crash — fallback to system fonts)
    if (fontError) {
      console.warn('[useAppReady] Font loading error:', fontError);
    }

    // Both conditions must be true before hiding the splash screen
    if ((fontsLoaded || fontError) && storeReady) {
      setIsReady(true);

      // Hide the splash screen
      SplashScreen.hideAsync().catch((err) => {
        console.warn('[useAppReady] Failed to hide splash screen:', err);
      });
    }
  }, [fontsLoaded, fontError, storeReady]);

  return isReady;
}
