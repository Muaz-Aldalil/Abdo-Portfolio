/*
 * Button.jsx — Reusable Button Component
 *
 * Editorial-minimal style: no shadows, no glows, just clean hover interaction.
 * Variants: primary, secondary, outline, ghost
 * States: idle, loading, disabled
 *
 * Where used: Hero (CV download, contact), Contact form submit,
 *             Project cards (View Project), Modal close (via ghost variant)
 * Called from: Any component needing a button
 *
 * Props:
 *   variant — 'primary' | 'secondary' | 'outline' | 'ghost'
 *   size — 'sm' | 'md' | 'lg'
 *   loading — Shows spinner + disables
 *   disabled — Visual + aria-disabled
 *   icon — Optional leading icon element
 *   className — Additional classes
 *   children — Button content
 *   ...rest — Spread to native button (onClick, type, etc.)
 */

import { cn } from '../../utils/helpers';

const variants = {
  primary:
    'bg-primary-600 hover:bg-primary-500 text-white',
  secondary:
    'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700',
  outline:
    'border border-primary-500 text-primary-500 hover:bg-primary-500/10',
  ghost:
    'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50',
};

const sizes = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  className = '',
  children,
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      className={cn(
        // Base styles
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium',
        'transition-all duration-200 ease-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
        // Variant + Size
        variants[variant],
        sizes[size],
        // States
        isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        !isDisabled && 'hover:-translate-y-0.5 active:scale-95 cursor-pointer',
        // Custom
        className
      )}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      {...rest}
    >
      {loading ? (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      ) : Icon ? (
        <span className="h-4 w-4" aria-hidden="true">
          {Icon}
        </span>
      ) : null}
      {children}
    </button>
  );
}
