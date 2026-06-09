/*
 * Navbar.jsx — Sticky Navigation Bar
 *
 * Main navigation component. Sticky at top, shows/hides based on scroll direction,
 * highlights the current active section.
 *
 * Where used: App.jsx — rendered at the top of every view
 * Calls: useScrollTo hook for active section tracking
 *
 * States:
 *   - mobileMenuOpen: toggles the mobile slide-out nav
 *   - scrolled: adds background blur when scrolled past hero
 *   - activeSection: highlighted nav link from useScrollTo
 *
 * Props: (none — reads from useScrollTo hook)
 */

import { useState, useEffect } from 'react';
import { useScrollTo } from '../../hooks/useScrollTo';
import { cn } from '../../utils/helpers';
import Button from '../ui/Button';
import ThemeToggle from '../ui/ThemeToggle';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const { scrollToSection, activeSection } = useScrollTo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // === Track scroll position for background style ===
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // === Close mobile menu on section click ===
  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-navbar-scrolled backdrop-blur-md border-b border-slate-800/50'
          : 'bg-transparent'
      )}
    >
      <nav className="section-container flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
        {/* === Logo / Brand === */}
        <button
          onClick={() => scrollToSection('hero')}
          className="text-xl font-display font-bold text-slate-100 hover:text-primary-400 transition-all duration-300 hover:scale-[1.02] cursor-pointer active:scale-95"
          aria-label="Scroll to top"
        >
          {'<Abdo />'}
        </button>

        {/* === Desktop Nav Links === */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer relative',
                  'after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:bg-primary-500 after:rounded-full after:scale-x-0 after:origin-left after:transition-transform after:duration-300',
                  'hover:after:scale-x-100',
                  activeSection === link.id
                    ? 'text-primary-400 bg-primary-500/10 after:scale-x-100'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                )}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* === Desktop Actions: ThemeToggle + Resume Button === */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="primary"
            size="sm"
            onClick={() => alert('CV download will be available here.')}
          >
            Download CV
          </Button>
        </div>

        {/* === Mobile Hamburger === */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all duration-200 hover:scale-105 active:scale-90 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* === Mobile Slide-Out Menu === */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-navbar-scrolled animate-slide-down">
          <ul className="section-container py-4 space-y-1" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={cn(
                    'w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 cursor-pointer relative',
                    'after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:bg-primary-500 after:rounded-full after:scale-x-0 after:origin-left after:transition-transform after:duration-200',
                    'hover:after:scale-x-100',
                    activeSection === link.id
                      ? 'text-primary-400 bg-primary-500/10 after:scale-x-100'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                  )}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="px-4 pt-4 border-t border-slate-700/50">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Theme</span>
                <ThemeToggle />
              </div>
            </li>
            <li className="px-4 pt-2">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => alert('CV download will be available here.')}
              >
                Download CV
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
