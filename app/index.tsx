/**
 * app/index.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Root entry point — handles the initial routing decision.
 *
 * LOGIC:
 *   - If the user is authenticated → redirect to (tabs)
 *   - If not → redirect to (auth)/login
 *
 * This file is intentionally minimal. Authentication state logic lives in
 * a dedicated auth store (add useAuthStore when implementing auth).
 *
 * Currently it redirects directly to tabs (boilerplate default).
 * Replace with real auth-gate logic when building the app.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { Redirect } from 'expo-router';

export default function Index() {
  // TODO: Replace with real auth check:
  //   const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  //   if (!isAuthenticated) return <Redirect href="/(auth)/login" />;

  return <Redirect href="/(tabs)" />;
}
