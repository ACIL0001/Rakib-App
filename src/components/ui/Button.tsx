/**
 * src/components/ui/Button.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Reusable, accessible Button component with multiple variants and sizes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  StyleSheet,
  View,
} from 'react-native';

import {
  createAnimatedComponent,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from './Text';
import { useThemeContext } from '@/providers/ThemeProvider';
import type { ColorTheme } from '@/constants';

// ── Types ──────────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type ButtonSize    = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?:          ButtonVariant;
  size?:             ButtonSize;
  loading?:          boolean;
  fullWidth?:        boolean;
  leftIcon?:         React.ReactNode;
  rightIcon?:        React.ReactNode;
  children:          React.ReactNode;
  style?:            object;
}

// ── Animated Pressable ─────────────────────────────────────────────────────
const AnimatedPressable = createAnimatedComponent(Pressable);

// ── Component ──────────────────────────────────────────────────────────────

export function Button({
  variant = 'primary',
  size    = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  leftIcon,
  rightIcon,
  children,
  onPress,
  onPressIn,
  onPressOut,
  accessibilityLabel,
  style,
  ...rest
}: ButtonProps) {
  const { colors } = useThemeContext();
  const scale = useSharedValue(1);

  // ── Spring press animation ─────────────────────────────────────────────

  const handlePressIn: PressableProps['onPressIn'] = (e) => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
    onPressIn?.(e);
  };

  const handlePressOut: PressableProps['onPressOut'] = (e) => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    onPressOut?.(e);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // ── Derived values ─────────────────────────────────────────────────────

  const isDisabled  = disabled ?? loading;
  const textVariant = size === 'sm' ? 'bodySm' : size === 'lg' ? 'bodyLg' : 'body';
  const textColor   = getTextColor(variant, colors, isDisabled ?? false);

  return (
    <AnimatedPressable
      style={[
        animatedStyle,
        styles.base,
        styles[size],
        fullWidth && styles.fullWidth,
        getVariantStyle(variant, colors),
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={isDisabled ? undefined : onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: isDisabled ?? false, busy: loading }}
      disabled={isDisabled}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon  && <View style={styles.iconLeft}>{leftIcon}</View>}
          <AppText
            variant={textVariant as 'body' | 'bodySm' | 'bodyLg'}
            weight="semibold"
            style={{ color: textColor }}
            numberOfLines={1}
          >
            {children}
          </AppText>
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      )}
    </AnimatedPressable>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────

function getVariantStyle(variant: ButtonVariant, colors: ColorTheme): object {
  switch (variant) {
    case 'primary':     return { backgroundColor: colors.primary };
    case 'secondary':   return { backgroundColor: colors.secondary };
    case 'outline':     return { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary };
    case 'ghost':       return { backgroundColor: 'transparent' };
    case 'destructive': return { backgroundColor: colors.destructive };
  }
}

function getTextColor(variant: ButtonVariant, colors: ColorTheme, disabled: boolean): string {
  if (disabled) return colors.foregroundSubtle;
  switch (variant) {
    case 'primary':     return colors.primaryForeground;
    case 'secondary':   return colors.secondaryForeground;
    case 'outline':     return colors.primary;
    case 'ghost':       return colors.primary;
    case 'destructive': return colors.destructiveForeground;
  }
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    borderRadius:   12,
    alignItems:     'center',
    justifyContent: 'center',
    overflow:       'hidden',
  },
  sm:        { height: 36, paddingHorizontal: 12, minWidth: 64 },
  md:        { height: 48, paddingHorizontal: 20, minWidth: 80 },
  lg:        { height: 56, paddingHorizontal: 28, minWidth: 100 },
  fullWidth: { width: '100%' },
  disabled:  { opacity: 0.45 },
  content: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
  },
  iconLeft:  { marginRight: 8 },
  iconRight: { marginLeft:  8 },
});
