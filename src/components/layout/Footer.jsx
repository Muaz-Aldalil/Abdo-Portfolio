/*
 * Footer.jsx — Site Footer
 *
 * Contains copyright, quick navigation links, contact links, and social media.
 * Rendered at the bottom of App.jsx after all sections.
 *
 * Where used: App.jsx — last element before closing div
 * Calls: useScrollTo hook for navigation
 *
 * Props: (none)
 */

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedinIn, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { useScrollTo } from '../../hooks/useScrollTo';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: '', icon: faGithub },
  { label: 'LinkedIn', href: '', icon: faLinkedinIn },
  { label: 'Twitter', href: '', icon: faXTwitter },
];

const QUICK_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const { scrollToSection } = useScrollTo();

  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* === Brand & Description === */}
          <div>
            <span className="text-xl font-display font-bold text-slate-100">{'<Abdo />'}</span>
            <p className="mt-3 text-sm text-slate-400 max-w-sm">
              Full-stack developer building modern web experiences. Let's create something amazing together.
            </p>
          </div>

          {/* === Quick Navigation === */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-slate-400 hover:text-primary-400 hover:-translate-x-0.5 transition-all duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* === Social & Contact === */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Connect</h3>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 w-10 rounded-lg bg-surface-alt text-slate-400 hover:bg-primary-600 hover:text-white hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                  aria-label={`Visit ${social.label}`}
                >
                  <FontAwesomeIcon icon={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Email:{' '}
              <a href="mailto:hello@abdo.dev" className="text-slate-400 hover:text-primary-400 transition-colors">
                hello@abdo.dev
              </a>
            </p>
          </div>
        </div>

        {/* === Bottom Bar === */}
        <div className="mt-12 pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500" dangerouslySetInnerHTML={{ __html: '' }} />
          <p className="text-xs text-slate-600" dangerouslySetInnerHTML={{ __html: '' }} />
        </div>
      </div>
    </footer>
  );
}
