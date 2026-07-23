/**
 * src/types/navigation.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Navigation type declarations for Expo Router typed routes.
 *
 * Expo Router v4 generates typed routes automatically when
 * `"experiments": { "typedRoutes": true }` is set in app.json.
 *
 * This file provides supplementary type declarations for:
 *   - Passing typed params between screens
 *   - Documenting the route structure
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Tab Navigator Routes ──────────────────────────────────────────────────

/** Routes available within the (tabs) group */
export type TabRoutes = {
  '/(tabs)':          undefined;
  '/(tabs)/index':    undefined;
  '/(tabs)/settings': undefined;
};

// ── Auth Navigator Routes ─────────────────────────────────────────────────

/** Routes available within the (auth) group */
export type AuthRoutes = {
  '/(auth)/login':    undefined;
  '/(auth)/register': undefined;
  '/(auth)/forgot-password': { email?: string };
};

// ── Root Navigator Routes ─────────────────────────────────────────────────

/** Combined route map for the entire app */
export type AppRoutes = TabRoutes & AuthRoutes & {
  '/': undefined;
};

// ── Utility Types ─────────────────────────────────────────────────────────

/**
 * Extract route params type for a given route.
 * Usage: RouteParams<'/(auth)/forgot-password'> → { email?: string }
 */
export type RouteParams<T extends keyof AppRoutes> = AppRoutes[T];
