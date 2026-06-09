/*
 * Projects.jsx — Featured Projects Section
 *
 * Displays a filterable, searchable grid of project cards.
 * Handles all 3 data states: Loading, Error, Empty.
 *
 * Where used: App.jsx — rendered as the third section after Skills
 * Calls: useApi hook, fetchProjects service, Card component, Skeleton, EmptyState
 *
 * States:
 *   Loading: Shows skeleton card placeholders (3 skeleton cards)
 *   Error:   Shows error message with retry button
 *   Empty:   Shows EmptyState with clear-filters action when no results match
 *   Success: Renders project cards grid
 *
 * Ready for backend:
 *   fetchProjects() in src/services/projectService.js already structured.
 *   When backend is ready, uncomment the API call lines in that file.
 *   Filtering and search will be handled server-side for performance.
 */

import { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { useInView } from '../../hooks/useInView';
import { fetchProjects } from '../../services/projectService';
import Card from '../ui/Card';
import Skeleton from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import { truncate } from '../../utils/helpers';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Full Stack', 'Personal'];

/**
 * ProjectCard — Individual project card in the grid
 *
 * Renders thumbnail, title, description, technologies, and status badge.
 * Clicking opens the ProjectModal with full details.
 *
 * @param {object} project — Project data object
 * @param {Function} onSelect — Callback when card is clicked (opens modal)
 */
function ProjectCard({ project, onSelect }) {
  const statusColors = {
    Production: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    Live: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    Personal: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  };

  return (
    <Card onClick={() => onSelect(project)}>
      {/* === Thumbnail placeholder (replace with <img> when images are ready) === */}
      <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center overflow-hidden">
          {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} thumbnail`}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
            width={400}
            height={225}
          />
        ) : (
          <span className="text-slate-600 font-mono text-sm transition-all duration-300 group-hover:text-slate-500 group-hover:scale-105">Preview</span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-display font-semibold text-slate-100 transition-colors duration-200 group-hover:text-primary-400">
            {project.title}
          </h3>
          <span
            className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full border transition-all duration-200 group-hover:scale-105 ${
              statusColors[project.status] || 'text-slate-400 border-slate-600'
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="text-sm text-slate-400 mb-4 line-clamp-2">
          {truncate(project.description, 120)}
        </p>

        {/* === Tech badges === */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-0.5 rounded bg-slate-700/50 text-slate-400"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded bg-slate-700/50 text-slate-500">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function Projects({ onSelectProject }) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  // === Fetch projects with current filters ===
  const { data: projects, loading, error, refetch } = useApi(
    () => fetchProjects({ category, search }),
    [category, search]
  );

  return (
    <section id="projects" ref={ref} className="section-padding">
      <div className="section-container">
        {/* === Section Header === */}
        <div
          className={`text-center mb-12 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-heading">Projects</h2>
          <p className="section-subheading mx-auto">
            A selection of things I've built — from full-stack apps to open-source tools.
          </p>
        </div>

        {/* === Filters: Category buttons + Search === */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 transition-all duration-500 ease-out delay-200 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {/* Category filter buttons */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer active:scale-95 ${
                  category === cat
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                    : 'bg-slate-800/50 text-slate-400 hover:text-slate-100 hover:bg-slate-700/50 hover:-translate-y-0.5 border border-slate-700/50'
                }`}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-auto">
            <input
              type="search"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 px-4 py-2 pl-10 text-sm bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
              aria-label="Search projects"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>
        </div>

        {/* === Content Area: Loading / Error / Empty / Grid === */}
        <div className="min-h-[300px]">
          {/* Loading state === */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Skeleton variant="card" count={3} />
            </div>
          )}

          {/* Error state === */}
          {error && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-red-400 mb-4">
                <svg className="h-12 w-12 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              </div>
              <h3 className="text-lg font-display font-semibold text-slate-300">
                Failed to load projects
              </h3>
              <p className="text-sm text-slate-500 mt-1 mb-4">{error}</p>
              <button
                onClick={refetch}
                className="px-4 py-2 text-sm font-medium text-primary-400 hover:text-primary-300 border border-slate-700 rounded-lg hover:bg-slate-800 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty state (loaded successfully but no results) === */}
          {!loading && !error && projects && projects.length === 0 && (
            <EmptyState
              title="No projects found"
              description={search ? 'Try a different search term.' : 'No projects in this category yet.'}
              actionLabel={search || category !== 'All' ? 'Clear filters' : undefined}
              onAction={() => {
                setSearch('');
                setCategory('All');
              }}
            />
          )}

          {/* Success state: project grid === */}
          {!loading && !error && projects && projects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={`transition-all duration-500 ease-out ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${(index % 3) * 100}ms` }}
                >
                  <ProjectCard project={project} onSelect={onSelectProject} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
