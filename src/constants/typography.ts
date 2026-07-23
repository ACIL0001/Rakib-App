/**
 * src/constants/typography.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Typography scale constants.
 *
 * KEY NAMES use camelCase throughout (bodyLg, bodySm) to be valid as
 * object keys without bracket notation, matching the Typography Record.
 *
 * The Tailwind scale in tailwind.config.js uses kebab-case for className
 * use (body-lg, body-sm) — these are separate from the JS object keys here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Available font family names */
export const FontFamily = {
  regular:  'Inter_400Regular',
  semibold: 'Inter_600SemiBold',
  bold:     'Inter_700Bold',
  mono:     'SpaceMono_400Regular',
} as const;

export type FontFamilyKey = keyof typeof FontFamily;

/** Font size + line height pair */
export type TypographyToken = {
  fontSize:       number;
  lineHeight:     number;
  letterSpacing?: number;
};

export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'bodyLg'
  | 'body'
  | 'bodySm'
  | 'caption'
  | 'label';

export const Typography: Record<TypographyVariant, TypographyToken> = {
  display: { fontSize: 36, lineHeight: 44, letterSpacing: -0.72 },
  h1:      { fontSize: 30, lineHeight: 38, letterSpacing: -0.3  },
  h2:      { fontSize: 24, lineHeight: 32 },
  h3:      { fontSize: 20, lineHeight: 28 },
  h4:      { fontSize: 18, lineHeight: 26 },
  bodyLg:  { fontSize: 17, lineHeight: 26 },
  body:    { fontSize: 15, lineHeight: 24 },
  bodySm:  { fontSize: 13, lineHeight: 20 },
  caption: { fontSize: 12, lineHeight: 18 },
  label:   { fontSize: 11, lineHeight: 16, letterSpacing: 0.55 },
};

export const FontWeight = {
  regular:  '400' as const,
  medium:   '500' as const,
  semibold: '600' as const,
  bold:     '700' as const,
};
