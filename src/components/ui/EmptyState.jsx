/*
 * EmptyState.jsx — Empty / No Data State Component
 *
 * Displays a friendly message with optional action CTA when there's no data.
 * Used in place of data lists when the result set is empty.
 *
 * Where used: Projects grid (no matching filters), Blog grid (no posts found),
 *             any data-driven section with zero results
 * Called from: Section components after data fetch returns empty array
 *
 * Props:
 *   title — Heading text (default: "No results found")
 *   description — Subtitle explanation
 *   actionLabel — Optional CTA button text
 *   onAction — Optional CTA click handler (e.g., clear filters)
 *   icon — Optional custom icon element
 */

import { cn } from '../../utils/helpers';

const defaultIcon = (
  <svg className="h-12 w-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
  </svg>
);

export default function EmptyState({
  title = 'No results found',
  description = 'Try adjusting your search or filters.',
  actionLabel,
  onAction,
  icon,
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 text-center',
        className
      )}
    >
      <div className="text-slate-600 mb-4">{icon || defaultIcon}</div>
      <h3 className="text-lg font-display font-semibold text-slate-300">{title}</h3>
      {description && (
        <p className="text-sm text-slate-500 mt-1 max-w-sm">{description}</p>
      )}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 px-4 py-2 text-sm font-medium text-primary-400 hover:text-primary-300 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
