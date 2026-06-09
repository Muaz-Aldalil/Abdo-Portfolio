/*
 * validators.js — Form Validation Utilities
 *
 * Pure validation functions used by the Contact form and any future forms.
 * Each validator returns an error string or null (valid).
 *
 * Called from: Contact section, future form components
 * Ready for: Integration with React Hook Form or Zod — swap in place
 */

/**
 * validateRequired — Check that a value is non-empty
 *
 * @param {string} value — The field value
 * @param {string} fieldName — Human-readable field name for error message
 * @returns {string|null} — Error message or null if valid
 */
export function validateRequired(value, fieldName = 'This field') {
  if (!value || (typeof value === 'string' && value.trim().length === 0)) {
    return `${fieldName} is required`;
  }
  return null;
}

/**
 * validateEmail — Check for valid email format
 *
 * Uses a simple but robust regex. Not RFC 5322 compliant (overkill for forms).
 *
 * @param {string} email — The email to validate
 * @returns {string|null} — Error message or null if valid
 */
export function validateEmail(email) {
  if (!email || email.trim().length === 0) return 'Email is required';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  return null;
}

/**
 * validateMinLength — Check minimum character length
 *
 * @param {string} value — The value to check
 * @param {number} min — Minimum length required
 * @param {string} fieldName — Human-readable field name
 * @returns {string|null} — Error message or null if valid
 */
export function validateMinLength(value, min = 10, fieldName = 'This field') {
  if (!value || value.trim().length < min) {
    return `${fieldName} must be at least ${min} characters`;
  }
  return null;
}

/**
 * validateForm — Run multiple validators and return all errors
 *
 * Used by: Contact form onSubmit to validate all fields at once.
 * Returns an object where keys match field names and values are error strings.
 *
 * @param {object} values — Form values object { fieldName: value }
 * @param {object} rules — Validation rules { fieldName: [validatorFns] }
 * @returns {object} — Errors object { fieldName: "error message" } (empty = valid)
 *
 * @example
 * const errors = validateForm(
 *   { name: '', email: 'bad' },
 *   { name: [v => validateRequired(v, 'Name')], email: [validateEmail] }
 * );
 * // => { name: 'Name is required', email: 'Please enter a valid email address' }
 */
export function validateForm(values, rules) {
  const errors = {};

  for (const [field, validators] of Object.entries(rules)) {
    for (const validator of validators) {
      const error = validator(values[field]);
      if (error) {
        errors[field] = error;
        break; // First error per field wins
      }
    }
  }

  return errors;
}
