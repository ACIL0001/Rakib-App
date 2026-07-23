// metro.config.js
// ─────────────────────────────────────────────────────────────────────────────
// Metro bundler configuration for NativeWind v4.
//
// NativeWind v4 requires a custom Metro transformer that:
//   1. Processes global.css through the Tailwind CLI to generate CSS output
//   2. Injects the resulting styles into the JS bundle via a virtual module
//
// Reference: https://www.nativewind.dev/v4/getting-started/metro-bundler
// ─────────────────────────────────────────────────────────────────────────────

const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {
  // Path to your global CSS file containing Tailwind directives and CSS variables
  input: './global.css',
});
