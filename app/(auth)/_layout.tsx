/**
 * app/(auth)/_layout.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Auth Group Layout — Stack navigator for authentication screens.
 *
 * Screens in this group:
 *   • login.tsx
 *   • register.tsx      (add when needed)
 *   • forgot-password.tsx (add when needed)
 *
 * HOW IT WORKS:
 *   - Exposed as a modal group from the root layout (slide_from_bottom)
 *   - Has its own Stack with a consistent header style
 *   - The header uses theme colors for automatic dark/light support
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';

import { Stack } from 'expo-router';

import { useThemeContext } from '@/providers/ThemeProvider';
import { FontFamily } from '@/constants';

export default function AuthLayout() {
  const { colors } = useThemeContext();

  return (
    <Stack
      screenOptions={{
        // ── Header style ────────────────────────────────────────────────
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor:       colors.foreground,
        headerShadowVisible:   false,
        headerBackTitle:       '',
        headerTitleStyle: {
          fontFamily: FontFamily.bold,
          fontSize:   18,
          color:      colors.foreground,
        },

        // ── Content area background ──────────────────────────────────────
        contentStyle: {
          backgroundColor: colors.background,
        },

        // ── Animation ─────────────────────────────────────────────────
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          title: '',
          headerShown: false, // Login is full-bleed, no header
        }}
      />
    </Stack>
  );
}
