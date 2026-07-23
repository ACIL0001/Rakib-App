/**
 * app/_layout.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * ROOT LAYOUT — The top of the Expo Router navigation tree.
 *
 * RESPONSIBILITIES:
 *   1. Initialize app (fonts + store rehydration) via useAppReady
 *   2. Wrap everything in GestureHandlerRootView (required by react-native-gesture-handler)
 *   3. Provide global state:  QueryProvider (TanStack Query)
 *   4. Provide global theme:  ThemeProvider (Zustand → NativeWind)
 *   5. Define the root Stack navigator with two groups:
 *        (tabs)  — authenticated main app screens
 *        (auth)  — unauthenticated login/register screens
 *   6. Keep the splash screen visible until isReady === true
 *
 * ROUTING STRATEGY:
 *   The actual redirect logic (tabs vs auth) lives in app/index.tsx.
 *   This root layout only defines the available routes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import '../global.css'; // ← NativeWind MUST import global.css in root layout

import React from 'react';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeProvider, useThemeContext } from '@/providers/ThemeProvider';
import { useAppReady } from '@/hooks/useAppReady';

// ── Inner layout (uses ThemeProvider context) ──────────────────────────────

function RootLayoutInner() {
  const isReady = useAppReady();
  const { colorTheme } = useThemeContext();

  // While initializing, return null so the splash screen remains visible
  if (!isReady) return null;

  return (
    <>
      {/* StatusBar adapts to the current theme */}
      <StatusBar style={colorTheme === 'dark' ? 'light' : 'dark'} />

      <Stack screenOptions={{ headerShown: false }}>
        {/* ── Main app (authenticated) ──────────────────────────────────── */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* ── Auth screens (unauthenticated) ─────────────────────────────── */}
        <Stack.Screen
          name="(auth)"
          options={{
            headerShown: false,
            // Slide in from bottom for a modal feel on auth screens
            animation: 'slide_from_bottom',
          }}
        />

        {/* ── Catch-all 404 ─────────────────────────────────────────────── */}
        <Stack.Screen name="+not-found" />
      </Stack>
    </>
  );
}

// ── Root Layout (provider shell) ───────────────────────────────────────────

export default function RootLayout() {
  return (
    // GestureHandlerRootView: required at the root for gesture support
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* SafeAreaProvider: needed for useSafeAreaInsets across all screens */}
      <SafeAreaProvider>
        {/* TanStack Query: all useQuery/useMutation calls need this */}
        <QueryProvider>
          {/* ThemeProvider: reads Zustand, syncs NativeWind colorScheme */}
          <ThemeProvider>
            <RootLayoutInner />
          </ThemeProvider>
        </QueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
