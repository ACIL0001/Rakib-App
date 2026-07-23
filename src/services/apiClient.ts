/**
 * src/services/apiClient.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Axios HTTP client configured for production use.
 *
 * FEATURES:
 *   1. Base URL from environment variable
 *   2. Request interceptor — injects Bearer token from SecureStore
 *   3. Response interceptor — normalizes errors into ApiError shape
 *   4. 401 handling — hook point for token refresh logic
 *   5. Network error detection
 *
 * USAGE:
 *   import { apiClient } from '@/services';
 *   const { data } = await apiClient.get<ApiResponse<User>>('/users/me');
 *
 *   // With TanStack Query:
 *   const query = useQuery({
 *     queryKey: ['user', 'me'],
 *     queryFn: () => apiClient.get('/users/me').then(r => r.data),
 *   });
 * ─────────────────────────────────────────────────────────────────────────────
 */

import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

import { StorageKeys, secureGet } from '@/utils/storage';
import type { ApiError } from '@/types';

// ── Constants ──────────────────────────────────────────────────────────────

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://api.example.com/v1';
const REQUEST_TIMEOUT_MS = 15_000; // 15 seconds

// ── Axios Instance ─────────────────────────────────────────────────────────

/**
 * The configured Axios instance to use throughout the app.
 * Import this, not the raw `axios` object.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ── Request Interceptor ────────────────────────────────────────────────────

/**
 * Before every request:
 *   1. Retrieve the access token from SecureStore
 *   2. Inject it as a Bearer Authorization header
 */
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await secureGet(StorageKeys.ACCESS_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      // If token retrieval fails, proceed without auth header
      // (the server will respond with 401 which the response interceptor handles)
      console.warn('[apiClient] Could not retrieve access token:', error);
    }
    return config;
  },
  (error: unknown) => {
    return Promise.reject(error);
  }
);

// ── Response Interceptor ───────────────────────────────────────────────────

/**
 * After every response:
 *   SUCCESS (2xx): pass through transparently
 *   ERROR:
 *     - 401 Unauthorized → hook point for token refresh (see TODO below)
 *     - 4xx / 5xx → normalize into ApiError shape
 *     - Network error → normalize into ApiError shape
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,

  async (error: AxiosError<ApiError>) => {
    const originalConfig = error.config as AxiosRequestConfig & { _retried?: boolean };

    // ── 401 Unauthorized ─────────────────────────────────────────────────
    if (error.response?.status === 401 && !originalConfig._retried) {
      originalConfig._retried = true;

      // TODO: Implement token refresh here.
      // Example flow:
      //   1. Get refreshToken from SecureStore
      //   2. POST /auth/refresh → get new accessToken
      //   3. Save new tokens to SecureStore
      //   4. Retry the original request:
      //      return apiClient(originalConfig);
      //
      // If refresh fails, clear tokens and redirect to login:
      //   useAuthStore.getState().logout();
      //   router.replace('/(auth)/login');

      console.warn('[apiClient] 401 — token refresh not yet implemented');
    }

    // ── Normalize error shape ────────────────────────────────────────────
    const normalizedError: ApiError = {
      success:    false,
      statusCode: error.response?.status ?? 0,
      message:    error.response?.data?.message
                  ?? (error.request ? 'Network error — please check your connection' : error.message),
      errorCode:  error.response?.data?.errorCode,
      errors:     error.response?.data?.errors,
    };

    return Promise.reject(normalizedError);
  }
);
