/**
 * app/+not-found.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Catch-all 404 screen shown for unmatched routes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { StyleSheet } from 'react-native';

import { Link, Stack } from 'expo-router';

import { AppText } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useTheme } from '@/hooks/useTheme';

export default function NotFoundScreen() {
  const { colors } = useTheme();

  return (
    <ScreenWrapper contentStyle={styles.container}>
      <Stack.Screen options={{ title: 'Not Found' }} />

      <AppText variant="display" weight="bold" style={{ color: colors.foregroundSubtle }}>
        404
      </AppText>
      <AppText variant="h3" weight="semibold" style={{ color: colors.foreground }}>
        Page not found
      </AppText>
      <AppText variant="body" color="muted" style={styles.description}>
        The screen you're looking for doesn't exist or has been moved.
      </AppText>

      <Link href="/(tabs)" asChild>
        <Button variant="primary" size="md" onPress={() => {}}>
          Go to Home
        </Button>
      </Link>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems:     'center',
    justifyContent: 'center',
    padding:        24,
    gap:            16,
  },
  description: {
    textAlign:    'center',
    marginBottom: 8,
  },
});
