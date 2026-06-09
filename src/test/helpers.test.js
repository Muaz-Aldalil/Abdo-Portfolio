/*
 * helpers.test.js — Tests for utility functions
 *
 * Covers: cn, truncate, formatDate, debounce
 * Run with: npx vitest run
 */

import { describe, it, expect, vi } from 'vitest';
import { cn, truncate, formatDate, debounce } from '../utils/helpers';

describe('cn', () => {
  it('joins truthy class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('filters out falsy values', () => {
    expect(cn('a', false, null, undefined, 0, 'b')).toBe('a b');
  });

  it('returns empty string for no args', () => {
    expect(cn()).toBe('');
  });
});

describe('truncate', () => {
  it('returns string unchanged when shorter than maxLen', () => {
    expect(truncate('Hello', 10)).toBe('Hello');
  });

  it('truncates with ellipsis when longer than maxLen', () => {
    expect(truncate('Hello World This Is Long', 10)).toBe('Hello Worl...');
  });

  it('returns empty string for null/undefined', () => {
    expect(truncate(null)).toBe('');
    expect(truncate(undefined)).toBe('');
  });
});

describe('formatDate', () => {
  it('formats ISO date string', () => {
    const result = formatDate('2025-08-15T12:00:00Z');
    expect(result).toContain('Aug');
    expect(result).toContain('2025');
  });

  it('returns "Invalid date" for bad input', () => {
    expect(formatDate('not-a-date')).toBe('Invalid date');
  });
});

describe('debounce', () => {
  it('delays execution', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const debounced = debounce(fn, 300);

    debounced();
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it('cancels previous invocation on new call', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const debounced = debounce(fn, 300);

    debounced();
    debounced();
    debounced();

    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });
});
