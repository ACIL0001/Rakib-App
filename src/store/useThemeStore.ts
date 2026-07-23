/**
 * src/store/useThemeStore.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Zustand v5 store for managing theme preferences.
 *
 * COMPATIBLE WITH:
 *   - zustand@5.0.14
 *   - @react-native-async-storage/async-storage@3.1.x
 *
 * ZUSTAND v5 CHANGES:
 *   - `onRehydrateStorage` now receives the full store state (not undefined) on success
 *   - `createJSONStorage` usage unchanged
 *   - Store type inference improved — no manual generic needed in most cases
 *
 * FEATURES:
 *   - Three modes: 'light' | 'dark' | 'system'
 *   - Persisted to AsyncStorage (encrypted alternative: SecureStore)
 *   - `_hasHydrated` allows root layout to wait before rendering
 * ─────────────────────────────────────────────────────────────────────────────
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// ── Types ──────────────────────────────────────────────────────────────────

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeState {
  theme:        ThemeMode;
  /** True once AsyncStorage has finished loading the persisted value */
  _hasHydrated: boolean;
}

export interface ThemeActions {
  setTheme:       (theme: ThemeMode) => void;
  toggleTheme:    () => void;
  setHasHydrated: (value: boolean) => void;
}

export type ThemeStore = ThemeState & ThemeActions;

// ── Store ──────────────────────────────────────────────────────────────────

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      // ── Initial state ─────────────────────────────────────────────────
      theme:        'system',
      _hasHydrated: false,

      // ── Actions ───────────────────────────────────────────────────────

      setTheme: (theme) => set({ theme }),

      toggleTheme: () => {
        const current = get().theme;
        // 'system' → snaps to 'dark' on first toggle
        set({ theme: current === 'light' ? 'dark' : 'light' });
      },

      setHasHydrated: (value) => set({ _hasHydrated: value }),
    }),
    {
      name:    'theme-preferences',
      storage: createJSONStorage(() => AsyncStorage),

      // Only persist the theme choice — _hasHydrated is runtime-only
      partialize: (state): Pick<ThemeStore, 'theme'> => ({ theme: state.theme }),

      // Zustand v5: onRehydrateStorage receives (state | undefined, error | undefined)
      // state is defined on success, undefined on error
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.warn('[useThemeStore] Failed to rehydrate:', error);
        }
        // Mark hydration complete regardless of error so the app renders
        useThemeStore.getState().setHasHydrated(true);
      },
    }
  )
);
