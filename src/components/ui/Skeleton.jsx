/*
 * Skeleton.jsx — Loading Skeleton Component
 *
 * A CSS-only shimmer skeleton for content loading states.
 * Matches the shape of the content it's replacing.
 *
 * Where used: Projects grid loading, Blog grid loading, skill bars loading
 * Called from: Section components during data fetching
 *
 * Props:
 *   variant — 'card' | 'text' | 'circle' | 'bar'
 *   width — Custom width (e.g. '200px', '100%')
 *   height — Custom height
 *   count — Number of skeleton items to render (for grids)
 *   className — Additional classes
 */

import { cn } from '../../utils/helpers';

const variantStyles = {
  card: 'h-64 w-full rounded-xl',
  text: 'h-4 w-full rounded',
  circle: 'h-12 w-12 rounded-full',
  bar: 'h-2 w-full rounded-full',
};

export default function Skeleton({
  variant = 'text',
  width,
  height,
  count = 1,
  className = '',
}) {
  const items = Array.from({ length: count }, (_, i) => i);

  const style = {
    ...(width && { width }),
    ...(height && { height }),
  };

  return (
    <>
      {items.map((i) => (
        <div
          key={i}
          className={cn(
            'animate-pulse bg-slate-700/60',
            variantStyles[variant],
            className
          )}
          style={style}
          aria-hidden="true"
          role="presentation"
        />
      ))}
    </>
  );
}
