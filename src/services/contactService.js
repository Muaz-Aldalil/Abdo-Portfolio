/*
 * contactService.js — Contact Form API Service
 *
 * Handles form submission to the backend.
 *
 * READY FOR BACKEND:
 *   Currently logs to console as fallback.
 *   When your backend endpoint is ready, the function will POST to /contact.
 *
 * Called from: Contact section component on form submit
 */

import { api } from './apiClient';

/**
 * submitContactForm — Send contact form data to backend
 *
 * @param {object} formData — { name: string, email: string, subject: string, message: string }
 * @returns {Promise<object>} — Response with success status and optional message
 *
 * Called from: Contact section form onSubmit handler
 *
 * Loading state should be handled by the calling component.
 * Error state should be caught and displayed by the calling component.
 */
export async function submitContactForm(formData) {
  // ============================================================
  // TODO: Uncomment when backend API is ready
  // ============================================================
  // return api.post('/contact', formData);

  // === Fallback: simulate successful API call ===
  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log('[ContactForm] Submitted data (no backend connected):', formData);

  return {
    success: true,
    message: 'Thank you! Your message has been received. (Backend not connected — data logged to console)',
  };
}
