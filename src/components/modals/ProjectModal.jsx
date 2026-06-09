/*
 * ProjectModal.jsx — Project Detail Modal
 *
 * Full-screen modal showing detailed project information.
 * Loaded when a user clicks a project card in the Projects section.
 * Fetches project data by slug (supports API when connected).
 *
 * Where used: App.jsx — rendered conditionally when a project is selected
 * Calls: useApi hook, fetchProjectBySlug service, Modal component
 *
 * States:
 *   Loading: Skeleton text placeholders
 *   Error:   Inline error message with retry
 *   Not Found: Friendly message with close prompt
 *   Success: Full project details display
 *
 * Props:
 *   slug — string | null (the project slug to load, null = closed)
 *   onClose — Function to close the modal
 */

import { useApi } from '../../hooks/useApi';
import { fetchProjectBySlug } from '../../services/projectService';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';
import { formatDate } from '../../utils/helpers';

export default function ProjectModal({ slug, onClose }) {
  const { data: project, loading, error, refetch } = useApi(
    () => (slug ? fetchProjectBySlug(slug) : Promise.resolve(null)),
    [slug],
    { enabled: !!slug }
  );

  return (
    <Modal isOpen={!!slug} onClose={onClose} title={project?.title || 'Project Details'} size="lg">
      {/* === Loading State === */}
      {loading && (
        <div className="space-y-4">
          <Skeleton variant="text" className="h-8 w-3/4" />
          <Skeleton variant="card" className="h-56" />
          <Skeleton variant="text" count={4} />
        </div>
      )}

      {/* === Error State === */}
      {error && (
        <div className="text-center py-10">
          <p className="text-red-400 mb-3">{error}</p>
          <Button variant="outline" size="sm" onClick={refetch}>
            Retry
          </Button>
        </div>
      )}

      {/* === Not Found State === */}
      {!loading && !error && slug && !project && (
        <div className="text-center py-10">
          <p className="text-slate-400">Project not found.</p>
          <p className="text-sm text-slate-500 mt-1">It may have been removed or the link is incorrect.</p>
        </div>
      )}

      {/* === Success State */}
      {!loading && !error && project && (
        <div className="space-y-8">
          {/* === Hero Image === */}
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="w-full rounded-xl aspect-video object-cover"
              loading="lazy"
              width={800}
              height={450}
            />
          )}

          {/* === Metadata row === */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-700/50 text-slate-400">
              {project.status}
            </span>
            <span className="text-slate-500">{formatDate(project.date)}</span>
          </div>

          {/* === Description === */}
          <div>
            <h3 className="text-lg font-display font-semibold text-slate-200 mb-3">Overview</h3>
            <p className="text-slate-400 leading-relaxed">{project.longDescription || project.description}</p>
          </div>

          {/* === Challenges & Solutions === */}
          {project.challenges && project.challenges.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-display font-semibold text-slate-200 mb-3">Challenges</h3>
                <ul className="space-y-2">
                  {project.challenges.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="shrink-0 mt-0.5 h-1.5 w-1.5 rounded-full bg-red-400" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-display font-semibold text-slate-200 mb-3">Solutions</h3>
                <ul className="space-y-2">
                  {project.solutions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="shrink-0 mt-0.5 h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* === Technology Stack === */}
          <div>
            <h3 className="text-lg font-display font-semibold text-slate-200 mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm rounded-lg bg-slate-800 border border-slate-700 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* === Action Links === */}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="md">
                  Live Demo
                </Button>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" size="md">
                  View Source
                </Button>
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
