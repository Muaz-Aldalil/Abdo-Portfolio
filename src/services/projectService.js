/*
 * projectService.js — Project API Service
 *
 * All project-related API calls.
 *
 * READY FOR BACKEND:
 *   - Currently these functions return local static data as fallback.
 *   - When your backend is ready, uncomment the api.get() lines and
 *     delete/comment the local data fallback.
 *   - The shape of returned data matches the static mock in src/data/projects.js.
 *
 * Called from: Projects section, ProjectModal via useApi hook
 */

import { api } from './apiClient';
import localProjects from '../data/projects';

/**
 * fetchProjects — Get all projects
 *
 * Optional filters: category, search query, status
 * When backend is ready, pass filters as query params.
 *
 * @param {object} filters — { category?: string, search?: string, status?: string }
 * @returns {Promise<Array>} — Array of project objects
 *
 * Called from: Projects section component
 */
export async function fetchProjects(filters = {}) {
  // ============================================================
  // TODO: Uncomment when backend API is ready
  // ============================================================
  // return api.get('/projects', { params: filters });

  // === Fallback: return local data with client-side filtering ===
  let results = [...localProjects];

  if (filters.category && filters.category !== 'All') {
    results = results.filter((p) => p.category === filters.category);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (filters.status) {
    results = results.filter((p) => p.status === filters.status);
  }

  // Simulate network delay for realistic loading states
  await new Promise((resolve) => setTimeout(resolve, 300));

  return results;
}

/**
 * fetchProjectBySlug — Get a single project by slug
 *
 * Uses fetchProjects internally (optimized: would be a single API call with backend).
 *
 * @param {string} slug — The project slug (URL-friendly identifier)
 * @returns {Promise<object|null>} — Project object or null if not found
 *
 * Called from: ProjectModal component
 */
export async function fetchProjectBySlug(slug) {
  // ============================================================
  // TODO: Uncomment when backend API is ready
  // ============================================================
  // return api.get(`/projects/${slug}`);

  const projects = await fetchProjects();
  const project = projects.find((p) => p.slug === slug);
  return project || null;
}
