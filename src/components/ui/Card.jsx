/*
 * Card.jsx — Base Card Component
 *
 * A reusable card wrapper with hover lift effect.
 * Used as the base for ProjectCard, BlogCard, SkillCard, CertificateCard.
 *
 * Where used: Projects grid, Blog grid, Skills grid, Certificates grid
 * Called from: Section components that display items in cards
 *
 * Props:
 *   hover — Enable hover animation (default: true)
 *   onClick — Optional click handler (makes card clickable)
 *   className — Additional classes
 *   children — Card content
 *   ...rest — Spread to root div
 */

import { cn } from '../../utils/helpers';

export default function Card({
  hover = true,
  onClick,
  className = '',
  children,
  ...rest
}) {
  const isClickable = !!onClick;

  return (
    <div
      className={cn(
        // Base card styles
        'group bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden',
        'transition-all duration-300 ease-out',
        // Hover effect
        hover && 'hover:border-primary-500/30 hover:bg-slate-800/80 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/20',
        // Clickable
        isClickable && 'cursor-pointer',
        // Custom
        className
      )}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </div>
  );
}
