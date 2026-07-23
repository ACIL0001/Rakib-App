// eslint.config.js  (ESLint 9 Flat Config format)
// ─────────────────────────────────────────────────────────────────────────────
// ESLint 9 uses flat config (eslint.config.js) instead of .eslintrc.js.
// This replaces the old .eslintrc.js which is no longer supported in ESLint 9+.
//
// Plugins & configs:
//   @typescript-eslint — TypeScript-aware linting
//   eslint-plugin-react — JSX best practices
//   eslint-plugin-react-hooks — enforces hook rules
// ─────────────────────────────────────────────────────────────────────────────

import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';

export default [
  // ── Base recommended rules ───────────────────────────────────────────────
  js.configs.recommended,

  // ── TypeScript files ─────────────────────────────────────────────────────
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion:  'latest',
        sourceType:   'module',
        project:      ['./tsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react:                reactPlugin,
      'react-hooks':        reactHooksPlugin,
    },
    rules: {
      // ── React ──────────────────────────────────────────────────────────
      'react/react-in-jsx-scope':  'off',   // Not needed in React 17+
      'react/prop-types':          'off',   // TypeScript handles prop types

      // ── React Hooks ────────────────────────────────────────────────────
      'react-hooks/rules-of-hooks':  'error',
      'react-hooks/exhaustive-deps': 'warn',

      // ── TypeScript ─────────────────────────────────────────────────────
      '@typescript-eslint/no-explicit-any':           'warn',
      '@typescript-eslint/no-unused-vars':            ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-floating-promises':      'error',
      '@typescript-eslint/no-misused-promises':       'error',
      '@typescript-eslint/explicit-function-return-type': 'off',
    },
    settings: {
      react: { version: 'detect' },
    },
  },

  // ── Ignored paths ────────────────────────────────────────────────────────
  {
    ignores: [
      'node_modules/**',
      '.expo/**',
      'dist/**',
      'babel.config.js',
      'metro.config.js',
      'tailwind.config.js',
      'eslint.config.js',
    ],
  },
];
