/**
 * src/components/ui/Text.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Typography component linked to the design system scale.
 *
 * VARIANTS (camelCase — match Typography object keys):
 *   display | h1 | h2 | h3 | h4 | bodyLg | body | bodySm | caption | label
 *
 * COMPATIBLE WITH:
 *   - React 19
 *   - TypeScript 6 (satisfies operator used in constants)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { Text, type TextProps } from 'react-native';

import { Typography, FontFamily, type TypographyVariant, type ColorTheme } from '@/constants';
import { useThemeContext } from '@/providers/ThemeProvider';

// ── Types ──────────────────────────────────────────────────────────────────

export type TextVariant = TypographyVariant;
export type TextWeight  = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextColor   = 'default' | 'muted' | 'subtle' | 'primary' | 'destructive' | 'success';

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  weight?:  TextWeight;
  color?:   TextColor;
  children: React.ReactNode;
}

// ── Component ──────────────────────────────────────────────────────────────

export function AppText({
  variant = 'body',
  weight  = 'regular',
  color   = 'default',
  style,
  children,
  ...rest
}: AppTextProps) {
  const { colors } = useThemeContext();

  // Fallback to 'body' token if variant is invalid (e.g., from dynamic props)
  const token = Typography[variant] ?? Typography.body;

  return (
    <Text
      style={[
        {
          fontSize:      token.fontSize,
          lineHeight:    token.lineHeight,
          letterSpacing: token.letterSpacing ?? undefined,
          fontFamily:    getFontFamily(weight),
          color:         resolveColor(color, colors),
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────

function getFontFamily(weight: TextWeight): string {
  switch (weight) {
    case 'regular':  return FontFamily.regular;
    case 'medium':   return FontFamily.regular;   // Inter has no 500 — use 400
    case 'semibold': return FontFamily.semibold;
    case 'bold':     return FontFamily.bold;
  }
}

function resolveColor(color: TextColor, colors: ColorTheme): string {
  switch (color) {
    case 'default':     return colors.foreground;
    case 'muted':       return colors.foregroundMuted;
    case 'subtle':      return colors.foregroundSubtle;
    case 'primary':     return colors.primary;
    case 'destructive': return colors.destructive;
    case 'success':     return colors.success;
  }
}

// ── Convenience Preset Exports ─────────────────────────────────────────────

export const Heading    = ({ children, ...p }: Omit<AppTextProps, 'variant'>) =>
  <AppText variant="h1" weight="bold" {...p}>{children}</AppText>;

export const Subheading = ({ children, ...p }: Omit<AppTextProps, 'variant'>) =>
  <AppText variant="h3" weight="semibold" {...p}>{children}</AppText>;

export const BodyText   = ({ children, ...p }: Omit<AppTextProps, 'variant'>) =>
  <AppText variant="body" {...p}>{children}</AppText>;

export const Caption    = ({ children, ...p }: Omit<AppTextProps, 'variant'>) =>
  <AppText variant="caption" color="muted" {...p}>{children}</AppText>;

export const Label      = ({ children, ...p }: Omit<AppTextProps, 'variant'>) =>
  <AppText variant="label" weight="semibold" {...p}>{children}</AppText>;
