/*
 * validators.test.js — Tests for form validation utilities
 *
 * Covers: validateRequired, validateEmail, validateMinLength, validateForm
 * Run with: npx vitest run
 */

import { describe, it, expect } from 'vitest';
import { validateRequired, validateEmail, validateMinLength, validateForm } from '../utils/validators';

describe('validateRequired', () => {
  it('returns null for non-empty string', () => {
    expect(validateRequired('hello')).toBeNull();
  });

  it('returns error for empty string', () => {
    expect(validateRequired('')).toBe('This field is required');
  });

  it('returns error for whitespace-only string', () => {
    expect(validateRequired('   ')).toBe('This field is required');
  });

  it('uses custom field name in error', () => {
    expect(validateRequired('', 'Name')).toBe('Name is required');
  });
});

describe('validateEmail', () => {
  it('returns null for valid email', () => {
    expect(validateEmail('user@example.com')).toBeNull();
  });

  it('returns error for missing @', () => {
    expect(validateEmail('userexample.com')).toBe('Please enter a valid email address');
  });

  it('returns error for empty input', () => {
    expect(validateEmail('')).toBe('Email is required');
  });
});

describe('validateMinLength', () => {
  it('returns null when long enough', () => {
    expect(validateMinLength('Hello World', 5)).toBeNull();
  });

  it('returns error when too short', () => {
    expect(validateMinLength('Hi', 5, 'Message')).toBe('Message must be at least 5 characters');
  });
});

describe('validateForm', () => {
  it('returns empty object when all valid', () => {
    const values = { name: 'John', email: 'john@example.com' };
    const rules = {
      name: [validateRequired],
      email: [validateEmail],
    };
    expect(validateForm(values, rules)).toEqual({});
  });

  it('returns errors for invalid fields', () => {
    const values = { name: '', email: 'bad' };
    const rules = {
      name: [(v) => validateRequired(v, 'Name')],
      email: [validateEmail],
    };
    const errors = validateForm(values, rules);
    expect(errors.name).toBe('Name is required');
    expect(errors.email).toBe('Please enter a valid email address');
  });
});
