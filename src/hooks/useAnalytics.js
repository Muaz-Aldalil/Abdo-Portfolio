/*
 * useAnalytics.js — Analytics Event Tracking Hook
 *
 * Provides a unified interface for sending analytics events.
 * Currently supports Google Analytics 4 (gtag) with a clean fallback
 * when analytics is not loaded.
 *
 * WHY THIS EXISTS:
 *   - All analytics calls go through one function
 *   - Adding a new analytics provider (Plausible, Mixpanel) happens here
 *   - Events are silently dropped if analytics isn't loaded (no errors)
 *
 * USAGE:
 *   import { useAnalytics } from '../../hooks/useAnalytics';
 *   const { trackEvent } = useAnalytics();
 *   trackEvent('project_view', { project: 'E-Commerce Platform' });
 *
 * Events to track:
 *   - page_view       → sent automatically when sections change
 *   - project_view    → user opens project modal
 *   - blog_view       → user opens blog modal
 *   - cv_download     → user clicks Download CV
 *   - contact_submit  → user submits contact form
 *   - social_click    → user clicks social link
 *
 * Called from: Any component that needs to track user interaction
 */

/**
 * trackEvent — Send event to all registered analytics providers
 *
 * Currently supports GA4 (gtag.js). Extend with more providers here.
 *
 * @param {string} eventName — Event name (e.g., 'project_view')
 * @param {object} params — Event parameters (e.g., { project_title: '...' })
 */
export function trackEvent(eventName, params = {}) {
  try {
    // === Google Analytics 4 ===
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }

    // === Future: Plausible ===
    // if (typeof window.plausible === 'function') {
    //   window.plausible(eventName, { props: params });
    // }

    // === Dev logging ===
    if (import.meta.env.DEV) {
      console.log(`[Analytics] ${eventName}`, params);
    }
  } catch {
    // Silently ignore analytics errors — never block the UI
  }
}

/**
 * useAnalytics — Hook returning analytics helpers
 *
 * Provides a consistent API for tracking events and page views.
 *
 * @returns {{ trackEvent: Function, trackPageView: Function }}
 */
export function useAnalytics() {
  /**
   * trackPageView — Send a virtual page view (for SPA section changes)
   *
   * In a single-page app, URL doesn't change between sections.
   * This sends a page_view event manually when sections change.
   *
   * @param {string} section — Section name (e.g., 'projects', 'blog')
   * @param {string} title — Page title override
   */
  const trackPageView = (section, title) => {
    trackEvent('page_view', {
      page_title: title || document.title,
      page_location: window.location.href,
      section,
    });
  };

  return { trackEvent, trackPageView };
}
