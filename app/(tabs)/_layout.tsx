/**
 * app/(tabs)/_layout.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Bottom Tab Navigator layout.
 *
 * Defines the tab bar with:
 *   • Home tab  (index)
 *   • Settings tab
 *
 * HOW TO ADD TABS:
 *   1. Create app/(tabs)/new-tab.tsx
 *   2. Add a <Tabs.Screen name="new-tab"> entry below
 *
 * STYLING:
 *   The tab bar uses theme colors from useThemeContext for automatic
 *   dark/light adaptation. Icons come from @expo/vector-icons/Ionicons.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { Platform, StyleSheet, type ColorValue } from 'react-native';

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useThemeContext } from '@/providers/ThemeProvider';

// ── Icon helper ────────────────────────────────────────────────────────────

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface TabIconProps {
  name:    IoniconsName;
  focused: boolean;
  color:   ColorValue;
  size:    number;
}

function TabIcon({ name, focused, color, size }: TabIconProps) {
  return (
    <Ionicons
      name={focused ? name : (`${name}-outline` as IoniconsName)}
      size={size}
      color={color}
    />
  );
}

// ── Layout ─────────────────────────────────────────────────────────────────

export default function TabsLayout() {
  const { colors } = useThemeContext();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // ── Tab bar appearance ───────────────────────────────────────────
        tabBarStyle: {
          backgroundColor:  colors.surface,
          borderTopColor:   colors.border,
          borderTopWidth:   StyleSheet.hairlineWidth,
          height:           Platform.OS === 'ios' ? 83 : 60,
          paddingBottom:    Platform.OS === 'ios' ? 28 : 8,
          paddingTop:       8,
        },

        // ── Active / inactive colors ──────────────────────────────────────
        tabBarActiveTintColor:   colors.primary,
        tabBarInactiveTintColor: colors.foregroundSubtle,

        // ── Label style ───────────────────────────────────────────────────
        tabBarLabelStyle: {
          fontSize:   11,
          fontFamily: 'Inter_600SemiBold',
          marginTop:  2,
        },
      }}
    >
      {/* ── Home Tab ──────────────────────────────────────────────────── */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: (props) => <TabIcon name="home" {...props} />,
          tabBarAccessibilityLabel: 'Home tab',
        }}
      />

      {/* ── Settings Tab ─────────────────────────────────────────────── */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: (props) => <TabIcon name="settings" {...props} />,
          tabBarAccessibilityLabel: 'Settings tab',
        }}
      />
    </Tabs>
  );
}

// StyleSheet is needed for hairlineWidth
