/*
 * helpers.js — Shared Utility Functions
 *
 * Pure utility functions used across the app.
 * No React dependencies — safe to import anywhere.
 *
 * Called from: components, services, hooks
 */

/**
 * cn — Conditionally join CSS class names
 *
 * Filters out falsy values and joins the rest with spaces.
 * Lightweight alternative to clsx — no external dependency needed.
 * Used by: all components for dynamic className construction
 *
 * @param {...(string|boolean|null|undefined)} classes — Class values to join
 * @returns {string} — Clean space-separated class string
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * truncate — Truncate a string to maxLen characters with ellipsis
 *
 * Used by: ProjectCard, BlogCard to shorten descriptions in cards
 *
 * @param {string} str — The string to truncate
 * @param {number} maxLen — Maximum character length before truncation
 * @returns {string} — Truncated string with "..." or original if shorter
 */
export function truncate(str, maxLen = 100) {
  if (!str || str.length <= maxLen) return str || '';
  return str.slice(0, maxLen).trimEnd() + '...';
}

/**
 * formatDate — Format an ISO date string to a readable format
 *
 * Used by: ProjectModal, BlogCard to display formatted dates
 *
 * @param {string|Date} dateInput — ISO string or Date object
 * @param {object} options — Intl.DateTimeFormat options (optional)
 * @returns {string} — Formatted date (e.g. "Jan 15, 2025")
 */
export function formatDate(dateInput, options = {}) {
  try {
    const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
    if (isNaN(date.getTime())) return 'Invalid date';

    const defaults = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...options,
    };

    return new Intl.DateTimeFormat('en-US', defaults).format(date);
  } catch {
    return 'Invalid date';
  }
}

/**
 * debounce — Create a debounced version of a function
 *
 * Delays invocation until after `delay` ms of inactivity.
 * Used by: search inputs, scroll handlers, resize listeners
 *
 * @param {Function} fn — Function to debounce
 * @param {number} delay — Delay in milliseconds (default: 300)
 * @returns {Function} — Debounced function with .cancel() method
 */
export function debounce(fn, delay = 300) {
  let timerId = null;

  const debounced = (...args) => {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(...args);
      timerId = null;
    }, delay);
  };

  debounced.cancel = () => {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  };

  return debounced;
}
