// babel.config.js
// ─────────────────────────────────────────────────────────────────────────────
// Expo's default Babel preset extended with:
//   1. NativeWind's plugin  — transforms className prop into StyleSheet styles
//   2. React Native Reanimated plugin — must always be LAST in the plugins list
//   3. module-resolver   — powers @/* absolute path aliases at compile time
//      (TSConfig paths are for the editor; Babel handles the actual resolution)
// ─────────────────────────────────────────────────────────────────────────────

module.exports = function (api) {
  api.cache(true);

  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
    ],
    plugins: [
      // ── Absolute path aliases ──────────────────────────────────────────────
      // Mirrors the paths defined in tsconfig.json so Metro can resolve them.
      [
        'module-resolver',
        {
          root: ['.'],
          alias: {
            '@': './src',
            '@app': './app',
            '@assets': './assets',
          },
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        },
      ],

      // ── React Native Reanimated ───────────────────────────────────────────
      // IMPORTANT: This MUST be listed last among the plugins.
      'react-native-reanimated/plugin',
    ],
  };
};
