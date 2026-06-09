/*
 * apiClient.js — Centralized HTTP Client
 *
 * Provides a configured fetch wrapper for all API calls.
 * Single source of truth for:
 *   - Base URL (from env variable)
 *   - Default headers (JSON, auth token)
 *   - Error handling & normalization
 *   - Request/response interceptors (extendable)
 *
 * WHY THIS EXISTS:
 *   All service files (projectService, blogService, contactService)
 *   import from apiClient instead of using fetch() directly.
 *   This means changing base URL, headers, or error handling happens in ONE place.
 *
 * TO CONNECT TO A BACKEND:
 *   1. Set VITE_API_URL in your .env file:
 *        VITE_API_URL=https://your-api.com/api/v1
 *   2. The client automatically picks it up below.
 *   3. All service functions will now call the real API.
 *
 * Called from: projectService.js, blogService.js, contactService.js
 */

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * apiClient — Core request function
 *
 * Every API call goes through this function.
 * It sets headers, handles JSON parsing, and normalizes errors.
 *
 * @param {string} endpoint — API path (e.g. "/projects" or "/contact")
 * @param {object} options — Fetch options (method, body, params, headers)
 * @returns {Promise<object>} — Parsed response data
 * @throws {ApiError} — Normalized error with status, message, and data
 *
 * @example
 * // GET request
 * const projects = await apiClient('/projects');
 *
 * // POST with body
 * const result = await apiClient('/contact', {
 *   method: 'POST',
 *   body: { name: 'John', email: 'john@example.com' },
 * });
 */
export async function apiClient(endpoint, options = {}) {
  const { method = 'GET', body, params, headers = {} } = options;

  // === Normalize: ensure endpoint starts with / ===
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  // === Build URL with query params ===
  const url = new URL(`${BASE_URL}${normalizedEndpoint}`, window.location.origin);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  // === Build headers ===
  const defaultHeaders = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  // === Attach auth token if available ===
  // Replace localStorage with your token storage mechanism
  const token = localStorage.getItem('auth_token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const mergedHeaders = { ...defaultHeaders, ...headers };

  // === Build fetch options ===
  const fetchOptions = {
    method,
    headers: mergedHeaders,
  };

  // === Attach body for non-GET requests ===
  if (body && method !== 'GET') {
    fetchOptions.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url.toString(), fetchOptions);

    // === Handle 204 No Content ===
    if (response.status === 204) {
      return { success: true, data: null };
    }

    // === Parse response body ===
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    // === Handle error responses ===
    if (!response.ok) {
      const error = new Error(data?.message || data?.error || `Request failed with status ${response.status}`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    // === Network / connection errors ===
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      const networkError = new Error('Network error. Please check your connection.');
      networkError.status = 0;
      networkError.data = null;
      throw networkError;
    }

    // Re-throw normalized API errors
    throw error;
  }
}

/**
 * Convenience methods for common HTTP verbs.
 * These mirror the shape of popular HTTP clients (Axios, ky, etc.)
 * for familiarity and easy migration.
 */

export const api = {
  get: (endpoint, options = {}) => apiClient(endpoint, { ...options, method: 'GET' }),

  post: (endpoint, body, options = {}) =>
    apiClient(endpoint, { ...options, method: 'POST', body }),

  put: (endpoint, body, options = {}) =>
    apiClient(endpoint, { ...options, method: 'PUT', body }),

  patch: (endpoint, body, options = {}) =>
    apiClient(endpoint, { ...options, method: 'PATCH', body }),

  delete: (endpoint, options = {}) => apiClient(endpoint, { ...options, method: 'DELETE' }),
};
