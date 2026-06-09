/*
 * useInView.js — Scroll-In View Detection Hook
 *
 * Detects when an element enters the viewport using IntersectionObserver.
 * Used for: fade-in animations on section scroll, lazy loading triggers.
 *
 * WHY NOT FRAMER MOTION:
 *   This hook provides lightweight scroll-triggered animations
 *   using pure CSS transitions — no animation library needed.
 *   When Framer Motion is added later, replace this with motion.div
 *   and whileInView prop.
 *
 * Called from: Any section/component that needs scroll-triggered animations
 *
 * @param {object} options — { threshold?: number, rootMargin?: string, once?: boolean }
 * @returns {{ ref: React.RefObject, inView: boolean }}
 *
 * @example
 * const { ref, inView } = useInView({ threshold: 0.2 });
 * // <div ref={ref} className={inView ? 'opacity-100' : 'opacity-0'}>
 */

import { useRef, useState, useEffect } from 'react';

export function useInView(options = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -50px 0px', once = true } = options;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
