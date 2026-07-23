/**
 * app/(auth)/login.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Login Screen Stub
 *
 * BOILERPLATE NOTE:
 *   This is a minimal stub demonstrating the auth screen structure.
 *   When implementing auth:
 *     1. Add form inputs (email/password TextInputs)
 *     2. Connect to useAuthStore or a useMutation from TanStack Query
 *     3. On success → router.replace('/(tabs)')
 *     4. Store tokens via secureSet(StorageKeys.ACCESS_TOKEN, token)
 *
 * DESIGN:
 *   - Gradient background using Expo LinearGradient (add as dep if needed)
 *   - Card-based form container
 *   - Fully keyboard-aware via ScreenWrapper
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';

import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { AppText, Heading, Caption } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, Radius } from '@/constants';

// ── Screen ─────────────────────────────────────────────────────────────────

export default function LoginScreen() {
  const { colors } = useTheme();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);

  // ── Handlers ─────────────────────────────────────────────────────────

  const handleLogin = async () => {
    if (!email || !password) return;

    setLoading(true);
    try {
      // TODO: Replace with real auth call:
      //   const { data } = await apiClient.post<ApiResponse<AuthTokens>>('/auth/login', { email, password });
      //   await secureSet(StorageKeys.ACCESS_TOKEN, data.data.accessToken);
      //   await secureSet(StorageKeys.REFRESH_TOKEN, data.data.refreshToken);

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Navigate to main app after successful login
      router.replace('/(tabs)');
    } catch (error) {
      console.error('[Login] Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────

  return (
    <ScreenWrapper
      disableKeyboardAvoid={false}
      contentStyle={styles.container}
      backgroundColor={colors.background}
    >
      {/* ── Branding ──────────────────────────────────────────────────── */}
      <View style={styles.branding}>
        <View style={[styles.logoPlaceholder, { backgroundColor: colors.primary }]}>
          <AppText
            variant="h2"
            weight="bold"
            style={{ color: colors.primaryForeground }}
          >
            B
          </AppText>
        </View>
        <Heading style={{ color: colors.foreground, marginTop: Spacing[4] }}>
          Welcome back
        </Heading>
        <AppText variant="body" color="muted" style={{ marginTop: Spacing[1] }}>
          Sign in to continue
        </AppText>
      </View>

      {/* ── Form Card ─────────────────────────────────────────────────── */}
      <Card style={styles.card}>

        {/* Email input */}
        <View style={styles.field}>
          <Caption style={styles.fieldLabel}>EMAIL ADDRESS</Caption>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.background,
                borderColor:     colors.border,
                color:           colors.foreground,
              },
            ]}
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={colors.foregroundSubtle}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            returnKeyType="next"
            accessibilityLabel="Email address input"
          />
        </View>

        {/* Password input */}
        <View style={styles.field}>
          <Caption style={styles.fieldLabel}>PASSWORD</Caption>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.background,
                borderColor:     colors.border,
                color:           colors.foreground,
              },
            ]}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={colors.foregroundSubtle}
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={() => void handleLogin()}
            accessibilityLabel="Password input"
          />
        </View>

        {/* Submit */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          onPress={() => void handleLogin()}
          style={{ marginTop: Spacing[2] }}
        >
          Sign In
        </Button>

        {/* Forgot password link */}
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          onPress={() => {/* navigate to forgot-password */}}
          style={{ marginTop: Spacing[1] }}
        >
          Forgot password?
        </Button>
      </Card>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <View style={styles.footer}>
        <AppText variant="bodySm" color="muted">
          Don't have an account?{'  '}
          <AppText
            variant="bodySm"
            weight="semibold"
            color="primary"
            onPress={() => {/* navigate to register */}}
          >
            Sign up
          </AppText>
        </AppText>
      </View>

    </ScreenWrapper>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    padding:        Spacing[6],
    justifyContent: 'center',
    gap:            Spacing[6],
  },
  branding: {
    alignItems:   'center',
    marginBottom: Spacing[2],
  },
  logoPlaceholder: {
    width:         72,
    height:        72,
    borderRadius:  Radius['2xl'],
    alignItems:    'center',
    justifyContent:'center',
  },
  card: {
    gap: Spacing[3],
  },
  field: {
    gap: Spacing[1],
  },
  fieldLabel: {
    letterSpacing: 1,
  },
  input: {
    height:         52,
    borderRadius:   Radius.md,
    borderWidth:    1,
    paddingHorizontal: Spacing[4],
    fontSize:       15,
    fontFamily:     'Inter_400Regular',
  },
  footer: {
    alignItems: 'center',
  },
});
