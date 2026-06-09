/*
 * Modal.jsx — Accessible Modal Overlay Component
 *
 * A generic modal dialog with overlay backdrop, keyboard trap,
 * focus management, and scroll lock.
 *
 * Where used: ProjectModal, BlogModal
 * Called from: Modals wrappers for project/blog detail views
 *
 * Props:
 *   isOpen — Boolean to show/hide modal
 *   onClose — Function to call when modal should close
 *   title — Modal heading text
 *   size — 'md' | 'lg' | 'xl' | 'full'
 *   children — Modal body content
 */

import { useEffect, useRef, useCallback } from 'react';
import { cn } from '../../utils/helpers';

const sizeStyles = {
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
  full: 'max-w-full mx-4',
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Modal({ isOpen, onClose, title, size = 'lg', children }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousActiveElement = useRef(null);

  // === Lock body scroll when modal is open ===
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // === Focus close button first when modal opens ===
  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  // === Close on Escape + Tab trap ===
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
        return;
      }

      // Tab/Shift+Tab cycle within modal
      if (e.key === 'Tab' && contentRef.current) {
        const focusable = contentRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  // === Close on overlay click (not on content click) ===
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current && onClose) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 backdrop-blur-sm p-4 pt-20 animate-fade-in"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
    >
      <div
        ref={contentRef}
        className={cn(
          'relative w-full bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl animate-slide-up',
          'focus:outline-none',
          sizeStyles[size]
        )}
      >
        {/* === Header === */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-900 rounded-t-2xl">
          <h2 className="text-xl font-display font-semibold text-slate-100">
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 hover:scale-110 active:scale-90 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            aria-label="Close dialog"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* === Body === */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
