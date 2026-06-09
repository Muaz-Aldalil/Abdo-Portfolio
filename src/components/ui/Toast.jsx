/*
 * Toast.jsx — Toast Notification Component
 *
 * Displays temporary notification messages (success, error, info).
 * Auto-dismisses after a configurable duration.
 *
 * Where used: Contact form (success/error feedback), any async action feedback
 * Called from: Any component after an action completes
 *
 * Props:
 *   message — String to display
 *   type — 'success' | 'error' | 'info'
 *   isVisible — Show/hide toggle
 *   onClose — Callback when toast should dismiss (for parent state control)
 *   duration — Auto-dismiss in ms (default: 5000, set 0 for manual close only)
 */

import { useEffect } from 'react';
import { cn } from '../../utils/helpers';

const typeStyles = {
  success: 'bg-emerald-600 border-emerald-500 text-white',
  error: 'bg-red-600 border-red-500 text-white',
  info: 'bg-slate-700 border-slate-600 text-slate-100',
};

const icons = {
  success: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  ),
  error: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M15 9l-6 6M9 9l6 6" />
    </svg>
  ),
  info: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
};

export default function Toast({
  message = '',
  type = 'info',
  isVisible = false,
  onClose,
  duration = 5000,
}) {
  useEffect(() => {
    if (isVisible && duration > 0 && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl border shadow-xl',
        'animate-slide-up',
        typeStyles[type]
      )}
      role="alert"
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <span aria-hidden="true">{icons[type]}</span>
      <p className="text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="ml-2 p-1 rounded-md hover:bg-black/20 hover:scale-110 active:scale-90 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        aria-label="Dismiss notification"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
