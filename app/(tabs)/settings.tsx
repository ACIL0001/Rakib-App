/**
 * app/(tabs)/settings.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Settings Tab Screen
 *
 * Demonstrates:
 *   ✓ Reading and writing theme preference via useTheme hook
 *   ✓ Dark/Light/System mode toggle (persisted to AsyncStorage)
 *   ✓ App version display from expo-constants
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { View, StyleSheet, Switch, Pressable } from 'react-native';

import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';

import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { AppText, Heading, Caption } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { useThemeStore, type ThemeMode } from '@/store';
import { Spacing, Radius } from '@/constants';

// ── Types ──────────────────────────────────────────────────────────────────

interface SettingsRowProps {
  icon:     React.ComponentProps<typeof Ionicons>['name'];
  label:    string;
  subtitle?: string;
  right?:   React.ReactNode;
  onPress?: () => void;
}

// ── Sub-components ─────────────────────────────────────────────────────────

function SettingsRow({ icon, label, subtitle, right, onPress }: SettingsRowProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        pressed && { opacity: 0.7 },
      ]}
      accessibilityRole={onPress ? 'button' : 'none'}
    >
      {/* Icon */}
      <View style={[styles.iconContainer, { backgroundColor: colors.primaryMuted }]}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>

      {/* Label */}
      <View style={styles.rowContent}>
        <AppText variant="body" weight="semibold">{label}</AppText>
        {subtitle && <AppText variant="caption" color="muted">{subtitle}</AppText>}
      </View>

      {/* Right element */}
      {right && <View style={styles.rowRight}>{right}</View>}
    </Pressable>
  );
}

// ── Theme Mode Selector ────────────────────────────────────────────────────

const THEME_OPTIONS: { label: string; value: ThemeMode; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { label: 'Light',  value: 'light',  icon: 'sunny-outline' },
  { label: 'Dark',   value: 'dark',   icon: 'moon-outline' },
  { label: 'System', value: 'system', icon: 'phone-portrait-outline' },
];

function ThemeModeSelector() {
  const { colors } = useTheme();
  const { theme: currentTheme, setTheme } = useThemeStore();

  return (
    <View style={styles.themeOptions}>
      {THEME_OPTIONS.map(({ label, value, icon }) => {
        const isSelected = currentTheme === value;
        return (
          <Pressable
            key={value}
            onPress={() => setTheme(value)}
            style={[
              styles.themeOption,
              {
                backgroundColor: isSelected ? colors.primary : colors.surface,
                borderColor:     isSelected ? colors.primary : colors.border,
                borderWidth:     1,
              },
            ]}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            accessibilityLabel={`${label} theme`}
          >
            <Ionicons
              name={icon}
              size={16}
              color={isSelected ? colors.primaryForeground : colors.foregroundMuted}
            />
            <AppText
              variant="caption"
              weight="semibold"
              style={{ color: isSelected ? colors.primaryForeground : colors.foregroundMuted }}
            >
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

// ── Screen ─────────────────────────────────────────────────────────────────

export default function SettingsScreen() {
  const { colors, colorTheme } = useTheme();
  const { toggleTheme } = useThemeStore();
  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <ScreenWrapper scrollable contentStyle={styles.container}>

      {/* ── Header ──────────────────────────────────────────────────── */}
      <View style={styles.header}>
        <Caption>CONFIGURATION</Caption>
        <Heading style={{ color: colors.foreground }}>Settings</Heading>
      </View>

      {/* ── Appearance Section ───────────────────────────────────────── */}
      <View style={styles.section}>
        <Caption style={styles.sectionLabel}>APPEARANCE</Caption>
        <Card>
          <SettingsRow
            icon="contrast-outline"
            label="Dark Mode"
            subtitle={`Currently: ${colorTheme}`}
            right={
              <Switch
                value={colorTheme === 'dark'}
                onValueChange={toggleTheme}
                trackColor={{
                  false: colors.border,
                  true:  colors.primary,
                }}
                thumbColor={colors.surface}
                accessibilityLabel="Toggle dark mode"
              />
            }
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.themeSelectorContainer}>
            <AppText variant="body" weight="semibold" style={styles.themeLabel}>
              Theme Mode
            </AppText>
            <ThemeModeSelector />
          </View>
        </Card>
      </View>

      {/* ── About Section ────────────────────────────────────────────── */}
      <View style={styles.section}>
        <Caption style={styles.sectionLabel}>ABOUT</Caption>
        <Card>
          <SettingsRow
            icon="information-circle-outline"
            label="Version"
            subtitle={`v${appVersion}`}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingsRow
            icon="code-slash-outline"
            label="Stack"
            subtitle="Expo SDK 52 · React Native · TypeScript"
          />
        </Card>
      </View>

    </ScreenWrapper>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    padding: Spacing[4],
    gap:     Spacing[4],
  },
  header: {
    gap: Spacing[1],
    marginBottom: Spacing[1],
  },
  section: {
    gap: Spacing[2],
  },
  sectionLabel: {
    paddingHorizontal: Spacing[1],
    letterSpacing: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: Spacing[1],
  },
  row: {
    flexDirection:  'row',
    alignItems:     'center',
    paddingVertical: Spacing[2],
    gap:            Spacing[3],
  },
  iconContainer: {
    width:         36,
    height:        36,
    borderRadius:  Radius.sm,
    alignItems:    'center',
    justifyContent:'center',
  },
  rowContent: {
    flex: 1,
    gap:  2,
  },
  rowRight: {
    marginLeft: Spacing[2],
  },
  themeSelectorContainer: {
    paddingVertical: Spacing[2],
    gap: Spacing[3],
  },
  themeLabel: {
    marginBottom: Spacing[1],
  },
  themeOptions: {
    flexDirection: 'row',
    gap:           Spacing[2],
  },
  themeOption: {
    flex:           1,
    borderRadius:   Radius.sm,
    paddingVertical: Spacing[2],
    alignItems:     'center',
    justifyContent: 'center',
    gap:            4,
  },
});
