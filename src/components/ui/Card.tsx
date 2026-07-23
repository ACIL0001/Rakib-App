/**
 * src/components/ui/Card.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Glassmorphism-ready Card component.
 *
 * VARIANTS:
 *   solid  — Solid surface background (default, both themes)
 *   glass  — Blurred transparent background (glassmorphism effect)
 *            Uses expo-blur BlurView for the frosted glass effect.
 *   ghost  — Completely transparent (no background, border only)
 *
 * USAGE:
 *   // Default card
 *   <Card>
 *     <AppText>Content</AppText>
 *   </Card>
 *
 *   // Glassmorphism card over a gradient/image background
 *   <Card variant="glass" intensity={40}>
 *     <AppText>Floating content</AppText>
 *   </Card>
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import {
  StyleSheet,
  View,
  type ViewStyle,
  type ViewProps,
} from 'react-native';

import { BlurView } from 'expo-blur';

import { Radius, Shadow } from '@/constants';
import { useThemeContext } from '@/providers/ThemeProvider';

// ── Types ──────────────────────────────────────────────────────────────────

export type CardVariant = 'solid' | 'glass' | 'ghost';

export interface CardProps extends ViewProps {
  /** Visual style variant */
  variant?: CardVariant;
  /**
   * Blur intensity for the glass variant (0–100).
   * Higher = more frosted. Ignored for solid/ghost.
   */
  intensity?: number;
  /** Override the border radius */
  radius?: number;
  /** Show/hide the border */
  bordered?: boolean;
  /** Override padding */
  padding?: number;
  /** Override style */
  style?: ViewStyle;
  children: React.ReactNode;
}

// ── Component ──────────────────────────────────────────────────────────────

export function Card({
  variant = 'solid',
  intensity = 40,
  radius = Radius.lg,
  bordered = false,
  padding = 16,
  style,
  children,
  ...rest
}: CardProps) {
  const { colors, colorTheme } = useThemeContext();

  const borderStyle: ViewStyle = bordered
    ? { borderWidth: 1, borderColor: colors.border }
    : {};

  // ── Glass variant ──────────────────────────────────────────────────────

  if (variant === 'glass') {
    return (
      <BlurView
        intensity={intensity}
        tint={colorTheme === 'dark' ? 'dark' : 'light'}
        style={[
          styles.base,
          { borderRadius: radius, padding },
          borderStyle,
          // Subtle overlay for better readability
          { backgroundColor: colorTheme === 'dark'
              ? 'rgba(255,255,255,0.08)'
              : 'rgba(255,255,255,0.65)'
          },
          style,
        ]}
        {...rest}
      >
        {children}
      </BlurView>
    );
  }

  // ── Ghost variant ──────────────────────────────────────────────────────

  if (variant === 'ghost') {
    return (
      <View
        style={[
          styles.base,
          { borderRadius: radius, padding, backgroundColor: 'transparent' },
          { borderWidth: 1, borderColor: colors.border },
          style,
        ]}
        {...rest}
      >
        {children}
      </View>
    );
  }

  // ── Solid variant (default) ────────────────────────────────────────────

  return (
    <View
      style={[
        styles.base,
        { borderRadius: radius, padding, backgroundColor: colors.surface },
        Shadow.sm,
        borderStyle,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
