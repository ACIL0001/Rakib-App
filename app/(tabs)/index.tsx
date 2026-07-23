/**
 * app/(tabs)/index.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Home Tab Screen — Demonstrates all UI components and design system tokens.
 *
 * This is a showcase/demo screen that visually validates:
 *   ✓ Theme colors (background, surface, text hierarchy)
 *   ✓ Button component (all variants + sizes)
 *   ✓ Card component (solid, glass, ghost)
 *   ✓ Typography scale
 *   ✓ TanStack Query integration (sample fetch)
 *
 * Replace this content with your app's actual Home screen.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

import { useQuery } from '@tanstack/react-query';

import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { AppText, Heading, Caption } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useThemeContext } from '@/providers/ThemeProvider';
import { Spacing } from '@/constants';

// ── Sample TanStack Query fetch ────────────────────────────────────────────

interface Post {
  id:    number;
  title: string;
  body:  string;
}

function useSamplePost() {
  return useQuery<Post>({
    queryKey: ['sample', 'post', 1],
    queryFn: async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json() as Promise<Post>;
    },
    staleTime: 60_000,
  });
}

// ── Screen Component ───────────────────────────────────────────────────────

export default function HomeScreen() {
  const { colors } = useThemeContext();
  const { data: post, isLoading, isError, refetch } = useSamplePost();

  return (
    <ScreenWrapper scrollable contentStyle={styles.container}>

      {/* ── Header ──────────────────────────────────────────────────── */}
      <View style={styles.header}>
        <Caption>BOILERPLATE DEMO</Caption>
        <Heading style={{ color: colors.foreground }}>
          Design System
        </Heading>
        <AppText variant="body" color="muted" style={styles.subtitle}>
          All components, tokens, and integrations verified below.
        </AppText>
      </View>

      {/* ── TanStack Query Demo ──────────────────────────────────────── */}
      <Card style={styles.section}>
        <AppText variant="h4" weight="semibold" style={styles.sectionTitle}>
          TanStack Query
        </AppText>
        {isLoading && <AppText color="muted">Loading post...</AppText>}
        {isError   && <AppText color="destructive">Failed to load post.</AppText>}
        {post && (
          <AppText variant="bodySm" color="muted" numberOfLines={2}>
            {post.title}
          </AppText>
        )}
        <View style={styles.row}>
          <Button
            variant="outline"
            size="sm"
            onPress={() => void refetch()}
            loading={isLoading}
          >
            Refetch
          </Button>
        </View>
      </Card>

      {/* ── Button Variants ──────────────────────────────────────────── */}
      <Card style={styles.section}>
        <AppText variant="h4" weight="semibold" style={styles.sectionTitle}>
          Button Variants
        </AppText>
        <View style={styles.buttonGrid}>
          <Button variant="primary"     size="md" fullWidth onPress={() => {}}>Primary</Button>
          <Button variant="secondary"   size="md" fullWidth onPress={() => {}}>Secondary</Button>
          <Button variant="outline"     size="md" fullWidth onPress={() => {}}>Outline</Button>
          <Button variant="ghost"       size="md" fullWidth onPress={() => {}}>Ghost</Button>
          <Button variant="destructive" size="md" fullWidth onPress={() => {}}>Destructive</Button>
          <Button variant="primary"     size="md" fullWidth loading onPress={() => {}}>Loading...</Button>
          <Button variant="primary"     size="md" fullWidth disabled onPress={() => {}}>Disabled</Button>
        </View>
      </Card>

      {/* ── Typography Scale ─────────────────────────────────────────── */}
      <Card style={styles.section}>
        <AppText variant="h4" weight="semibold" style={styles.sectionTitle}>
          Typography Scale
        </AppText>
        {(
          ['display', 'h1', 'h2', 'h3', 'h4', 'bodyLg', 'body', 'bodySm', 'caption', 'label'] as const
        ).map((variant) => (
          <View key={variant} style={styles.typoRow}>
            <Caption style={{ width: 72 }}>{variant}</Caption>
            <AppText variant={variant} weight={
              variant.startsWith('h') || variant === 'display' ? 'bold' : 'regular'
            }>
              The quick brown fox
            </AppText>
          </View>
        ))}
      </Card>

      {/* ── Card Variants ────────────────────────────────────────────── */}
      <AppText variant="h4" weight="semibold" style={[styles.sectionTitle, { marginTop: Spacing[4] }]}>
        Card Variants
      </AppText>
      <Card variant="solid"  style={StyleSheet.flatten([styles.section, { marginBottom: Spacing[3] }])}>
        <AppText weight="semibold">Solid Card</AppText>
        <AppText variant="bodySm" color="muted">Elevated surface with shadow</AppText>
      </Card>
      <Card variant="ghost"  style={StyleSheet.flatten([styles.section, { marginBottom: Spacing[3] }])}>
        <AppText weight="semibold">Ghost Card</AppText>
        <AppText variant="bodySm" color="muted">Transparent with border only</AppText>
      </Card>
      <Card variant="glass" intensity={50} style={StyleSheet.flatten([styles.section, { marginBottom: Spacing[6] }])}>
        <AppText weight="semibold">Glass Card</AppText>
        <AppText variant="bodySm" color="muted">Blur + transparent overlay</AppText>
      </Card>

    </ScreenWrapper>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    padding: Spacing[4],
    gap:     Spacing[3],
  },
  header: {
    marginBottom: Spacing[2],
    gap: Spacing[1],
  },
  subtitle: {
    marginTop: Spacing[1],
  },
  section: {
    gap: Spacing[3],
  },
  sectionTitle: {
    marginBottom: Spacing[1],
  },
  buttonGrid: {
    gap: Spacing[2],
  },
  row: {
    flexDirection: 'row',
    marginTop: Spacing[2],
  },
  typoRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           Spacing[3],
    paddingVertical: 2,
  },
});
