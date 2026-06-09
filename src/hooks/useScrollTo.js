/*
 * useScrollTo.js — Smooth Scroll to Section Hook
 *
 * Provides a function to smoothly scroll to a section by its ID.
 * Used by the Navbar for navigation links.
 *
 * Also exposes activeSection for tracking which section is in view
 * (useful for highlighting the active nav link).
 *
 * Called from: Navbar, any component needing scroll navigation
 */

import { useState, useEffect, useCallback } from 'react';
import { debounce } from '../utils/helpers';

/**
 * useScrollTo — Smooth scroll and active section tracking
 *
 * @returns {{ scrollToSection: Function, activeSection: string }}
 *
 * @example
 * const { scrollToSection, activeSection } = useScrollTo();
 * // Navigate:
 * scrollToSection('projects');
 * // Active section:
 * console.log(activeSection); // 'hero' | 'skills' | 'projects' | ...
 */
export function useScrollTo() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const handleScroll = debounce(() => {
      let current = 'hero';
      const scrollPos = window.scrollY + 120; // Offset for Navbar height

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          current = section.getAttribute('id') || 'hero';
        }
      });

      setActiveSection(current);
    }, 50);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run once on mount

    return () => {
      handleScroll.cancel();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /**
   * scrollToSection — Smooth scroll to a section by ID
   *
   * @param {string} sectionId — The id attribute of the target section
   */
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for sticky navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  }, []);

  return { scrollToSection, activeSection };
}
