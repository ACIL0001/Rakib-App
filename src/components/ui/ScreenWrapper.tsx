/**
 * src/components/ui/ScreenWrapper.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Foundation layout component for all screens.
 *
 * COMPOSES:
 *   SafeAreaView      → handles notch/home bar insets automatically
 *   KeyboardAvoidingView → pushes content up when keyboard appears
 *   ScrollView (optional) → makes content scrollable if needed
 *
 * USAGE:
 *   // Basic screen
 *   <ScreenWrapper>
 *     <View>...</View>
 *   </ScreenWrapper>
 *
 *   // Scrollable screen
 *   <ScreenWrapper scrollable>
 *     <LongContent />
 *   </ScreenWrapper>
 *
 *   // Without safe area (e.g., full-bleed header)
 *   <ScreenWrapper edges={[]} backgroundColor={colors.primary}>
 *     ...
 *   </ScreenWrapper>
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewProps,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';

import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useThemeContext } from '@/providers/ThemeProvider';

// ── Types ──────────────────────────────────────────────────────────────────

export interface ScreenWrapperProps {
  children: React.ReactNode;
  /** Make the content scrollable (wraps in ScrollView) */
  scrollable?: boolean;
  /** Override background color (defaults to theme background) */
  backgroundColor?: string;
  /** Safe area edges to inset (default: all edges) */
  edges?: Edge[];
  /** Extra style for the inner content container */
  contentStyle?: ViewStyle;
  /** Props forwarded to ScrollView when scrollable=true */
  scrollViewProps?: ScrollViewProps;
  /** Disable KeyboardAvoidingView (e.g., for screens with no inputs) */
  disableKeyboardAvoid?: boolean;
}

// ── Component ──────────────────────────────────────────────────────────────

export function ScreenWrapper({
  children,
  scrollable = false,
  backgroundColor,
  edges = ['top', 'bottom', 'left', 'right'],
  contentStyle,
  scrollViewProps,
  disableKeyboardAvoid = false,
}: ScreenWrapperProps) {
  const { colors } = useThemeContext();
  const bgColor = backgroundColor ?? colors.background;

  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...scrollViewProps}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, contentStyle]}>
      {children}
    </View>
  );

  const wrapped = disableKeyboardAvoid ? (
    content
  ) : (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
    >
      {content}
    </KeyboardAvoidingView>
  );

  return (
    <SafeAreaView
      style={[styles.flex, { backgroundColor: bgColor }]}
      edges={edges}
    >
      {wrapped}
    </SafeAreaView>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
