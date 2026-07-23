/**
 * src/types/api.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Global TypeScript interfaces for API communication.
 *
 * These types provide a consistent contract between the frontend and backend.
 * Extend these interfaces as your API evolves.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Generic Wrapper ────────────────────────────────────────────────────────

/**
 * Standard API response envelope.
 * Most endpoints should wrap their data in this shape.
 *
 * @template T - The shape of the `data` payload
 */
export interface ApiResponse<T = unknown> {
  /** Whether the request succeeded */
  success: boolean;
  /** The actual payload */
  data: T;
  /** Human-readable message from the server */
  message?: string;
  /** HTTP status code (mirrored in body for convenience) */
  statusCode?: number;
}

/**
 * Paginated API response envelope.
 * Use for list endpoints that support cursor/offset pagination.
 *
 * @template T - The shape of each item in `data`
 */
export interface PaginatedResponse<T = unknown> {
  success:    boolean;
  data:       T[];
  message?:   string;
  pagination: {
    page:       number;
    pageSize:   number;
    totalPages: number;
    totalItems: number;
    hasNext:    boolean;
    hasPrev:    boolean;
    /** Cursor for cursor-based pagination (optional) */
    nextCursor?: string;
  };
}

// ── Error Types ─────────────────────────────────────────────────────────────

/** Shape of an API error response body */
export interface ApiError {
  /** Whether the request succeeded — always false for errors */
  success: false;
  /** HTTP status code */
  statusCode: number;
  /** Error code string for programmatic handling (e.g., "UNAUTHORIZED") */
  errorCode?: string;
  /** Human-readable error message */
  message: string;
  /** Per-field validation errors (for 422 responses) */
  errors?: Record<string, string[]>;
}

// ── Auth Types ──────────────────────────────────────────────────────────────

export interface AuthTokens {
  accessToken:  string;
  refreshToken: string;
  expiresIn:    number; // seconds
}

export interface AuthUser {
  id:        string;
  email:     string;
  firstName: string;
  lastName:  string;
  avatarUrl?: string;
  role:       string;
  createdAt:  string;
}

// ── Query Key Factory ────────────────────────────────────────────────────────

/**
 * Helper type for TanStack Query key factories.
 * Ensures query keys are typed arrays (not plain strings).
 */
export type QueryKey = readonly (string | number | boolean | null | undefined | object)[];
