/**
 * src/utils/formatters.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Utility functions for formatting dates, currencies, numbers, and strings.
 *
 * All functions are pure (no side effects) and fully typed.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Date Formatting ────────────────────────────────────────────────────────

/**
 * Format a date as a human-readable string.
 * @example formatDate('2024-01-15') → "January 15, 2024"
 */
export function formatDate(
  date: string | Date,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  },
  locale = 'en-US'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return 'Invalid date';
  return new Intl.DateTimeFormat(locale, options).format(d);
}

/**
 * Format a date as relative time (e.g., "3 days ago", "in 2 hours").
 * @example formatRelativeTime(new Date(Date.now() - 86400000)) → "1 day ago"
 */
export function formatRelativeTime(date: string | Date, locale = 'en-US'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = Date.now();
  const diffMs = d.getTime() - now;
  const diffSec = Math.round(diffMs / 1000);
  const diffMin = Math.round(diffSec / 60);
  const diffHr  = Math.round(diffMin / 60);
  const diffDay = Math.round(diffHr / 24);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (Math.abs(diffSec) < 60) return rtf.format(diffSec, 'second');
  if (Math.abs(diffMin) < 60) return rtf.format(diffMin, 'minute');
  if (Math.abs(diffHr)  < 24) return rtf.format(diffHr,  'hour');
  if (Math.abs(diffDay) < 30) return rtf.format(diffDay, 'day');

  // Fall back to absolute date for older dates
  return formatDate(d, { month: 'short', day: 'numeric', year: 'numeric' }, locale);
}

// ── Currency / Number Formatting ───────────────────────────────────────────

/**
 * Format a number as currency.
 * @example formatCurrency(1234.5, 'USD') → "$1,234.50"
 */
export function formatCurrency(
  amount: number,
  currency = 'USD',
  locale = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style:    'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format a large number with K/M/B suffix.
 * @example formatCompactNumber(1500000) → "1.5M"
 */
export function formatCompactNumber(value: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    notation:           'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

// ── String Utilities ───────────────────────────────────────────────────────

/**
 * Capitalize the first letter of a string.
 * @example capitalize('hello world') → "Hello world"
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Truncate a string to a max length, adding an ellipsis.
 * @example truncate('Hello World', 8) → "Hello..."
 */
export function truncate(str: string, maxLength: number, ellipsis = '...'): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - ellipsis.length) + ellipsis;
}

/**
 * Generate initials from a full name (up to 2 characters).
 * @example getInitials('John Doe') → "JD"
 */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Mask a string (e.g., email or phone) for display.
 * @example maskEmail('john@example.com') → "jo**@example.com"
 */
export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  const visible = local.slice(0, 2);
  const masked  = '*'.repeat(Math.max(0, local.length - 2));
  return `${visible}${masked}@${domain}`;
}
