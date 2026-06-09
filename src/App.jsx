/*
 * App.jsx — Root Application Component
 *
 * Orchestrates the entire single-page portfolio.
 * Manages global UI state: selected project modal, selected blog modal.
 * Renders: SkipLink → Navbar → Hero → About → Skills → Projects → Certificates → Blog → Contact → Footer
 * Also manages: dynamic document.title, dynamic meta description.
 *
 * Where used: main.jsx — mounted into the DOM (wrapped in ErrorBoundary)
 * Calls: All section components, modal components, layout components
 *
 * State:
 *   selectedProjectSlug — When set, opens ProjectModal
 *   selectedPostSlug — When set, opens BlogModal
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Certificates from './components/sections/Certificates';
import Blog from './components/sections/Blog';
import Contact from './components/sections/Contact';
import ScrollToTop from './components/ui/ScrollToTop';
import { useScrollTo } from './hooks/useScrollTo';

// === Code-split modals — loaded only when opened ===
const ProjectModal = lazy(() => import('./components/modals/ProjectModal'));
const BlogModal = lazy(() => import('./components/modals/BlogModal'));

const SECTION_TITLES = {
  hero: 'Abdo — Full-Stack Developer Portfolio',
  about: 'About | Abdo',
  skills: 'Skills & Expertise | Abdo',
  projects: 'Projects | Abdo',
  certificates: 'Certifications | Abdo',
  blog: 'Blog & Articles | Abdo',
  contact: 'Contact | Abdo',
};

const SECTION_DESCRIPTIONS = {
  hero: 'Full-stack developer building performant, accessible web applications with React, Node.js, and modern technologies.',
  about: 'Professional background, career journey, and technical expertise.',
  skills: 'Technologies and tools I use daily: React, Node.js, PostgreSQL, TypeScript, Tailwind CSS, Docker, and more.',
  projects: 'Browse featured projects including full-stack apps, APIs, and open-source tools built with modern tech stacks.',
  certificates: 'Professional certifications including AWS, Meta, Google Cloud, and MongoDB.',
  blog: 'Articles on React, Tailwind CSS, API design, state management, and full-stack development best practices.',
  contact: 'Get in touch for freelance work, collaboration, or full-time opportunities.',
};

export default function App() {
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(null);
  const [selectedPostSlug, setSelectedPostSlug] = useState(null);
  const { activeSection } = useScrollTo();

  // === Dynamic document.title based on active section ===
  useEffect(() => {
    document.title = SECTION_TITLES[activeSection] || SECTION_TITLES.hero;
  }, [activeSection]);

  // === Dynamic meta description based on active section ===
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = SECTION_DESCRIPTIONS[activeSection] || SECTION_DESCRIPTIONS.hero;
    }
  }, [activeSection]);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* === Skip navigation link (keyboard users) === */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* === Navigation — always visible, sticky top === */}
      <Navbar />

      <main id="main-content">
        {/* === Sections in order === */}
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={(project) => setSelectedProjectSlug(project.slug)} />
        <Certificates />
        <Blog onSelectPost={(post) => setSelectedPostSlug(post.slug)} />
        <Contact />
      </main>

      {/* === Footer === */}
      <Footer />

      {/* === Scroll to Top Button === */}
      <ScrollToTop />

      {/* === Code-split modals — fallback shows nothing until loaded === */}
      <Suspense fallback={null}>
        <ProjectModal
          slug={selectedProjectSlug}
          onClose={() => setSelectedProjectSlug(null)}
        />
        <BlogModal
          slug={selectedPostSlug}
          onClose={() => setSelectedPostSlug(null)}
        />
      </Suspense>
    </div>
    </ThemeProvider>
  );
}
