/**
 * src/utils/storage.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Typed wrappers around AsyncStorage and Expo SecureStore.
 *
 * WHEN TO USE WHICH:
 *   AsyncStorage  — non-sensitive data (UI preferences, cached responses)
 *   SecureStore   — sensitive data (tokens, credentials) — encrypted on device
 *
 * USAGE:
 *   import { secureSet, secureGet, StorageKeys } from '@/utils/storage';
 *   await secureSet(StorageKeys.ACCESS_TOKEN, token);
 *   const token = await secureGet(StorageKeys.ACCESS_TOKEN);
 * ─────────────────────────────────────────────────────────────────────────────
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// ── Storage Key Registry ───────────────────────────────────────────────────

/**
 * Central registry of all storage keys.
 * Using an enum prevents typos and makes refactoring safe.
 */
export const StorageKeys = {
  // Auth tokens (SecureStore)
  ACCESS_TOKEN:  'auth.accessToken',
  REFRESH_TOKEN: 'auth.refreshToken',

  // Non-sensitive preferences (AsyncStorage)
  ONBOARDING_COMPLETE: 'app.onboardingComplete',
  LAST_SELECTED_TAB:   'app.lastSelectedTab',
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];

// ── SecureStore Helpers ────────────────────────────────────────────────────
// Expo SecureStore uses the iOS Keychain / Android Keystore.
// Data is encrypted at rest. Limited to string values.

/**
 * Store a string value in SecureStore.
 * @returns true on success, false on failure
 */
export async function secureSet(key: string, value: string): Promise<boolean> {
  try {
    await SecureStore.setItemAsync(key, value);
    return true;
  } catch (error) {
    console.error(`[SecureStore] Failed to set "${key}":`, error);
    return false;
  }
}

/**
 * Retrieve a string value from SecureStore.
 * @returns The stored string or null if not found
 */
export async function secureGet(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.error(`[SecureStore] Failed to get "${key}":`, error);
    return null;
  }
}

/**
 * Delete a value from SecureStore.
 * @returns true on success, false on failure
 */
export async function secureDelete(key: string): Promise<boolean> {
  try {
    await SecureStore.deleteItemAsync(key);
    return true;
  } catch (error) {
    console.error(`[SecureStore] Failed to delete "${key}":`, error);
    return false;
  }
}

// ── AsyncStorage Helpers ───────────────────────────────────────────────────
// Use for non-sensitive data only.

/**
 * Store a JSON-serializable value in AsyncStorage.
 */
export async function storageSet<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`[AsyncStorage] Failed to set "${key}":`, error);
    return false;
  }
}

/**
 * Retrieve and JSON-parse a value from AsyncStorage.
 * @returns Parsed value or null if not found / parse error
 */
export async function storageGet<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`[AsyncStorage] Failed to get "${key}":`, error);
    return null;
  }
}

/**
 * Remove a key from AsyncStorage.
 */
export async function storageDelete(key: string): Promise<boolean> {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`[AsyncStorage] Failed to delete "${key}":`, error);
    return false;
  }
}

/**
 * Clear all AsyncStorage data for this app.
 * USE WITH CAUTION — clears everything, including Zustand persist data.
 */
export async function storageClearAll(): Promise<boolean> {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('[AsyncStorage] Failed to clear all:', error);
    return false;
  }
}
