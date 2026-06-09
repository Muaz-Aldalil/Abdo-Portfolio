/*
 * blogService.js — Blog API Service
 *
 * All blog-related API calls.
 *
 * READY FOR BACKEND:
 *   Currently returns local static data as fallback.
 *   When backend is ready, uncomment api.get() lines.
 *
 * Called from: Blog section, BlogModal via useApi hook
 */

import { api } from './apiClient';
import localPosts from '../data/blogPosts';

/**
 * fetchPosts — Get all blog posts
 *
 * Supports: category filter, search, pagination (page, limit)
 *
 * @param {object} options — { category?: string, search?: string, page?: number, limit?: number }
 * @returns {Promise<{ posts: Array, total: number, page: number }>}
 *
 * Called from: Blog section component
 */
export async function fetchPosts(options = {}) {
  const { category, search, page = 1, limit = 6 } = options;

  // ============================================================
  // TODO: Uncomment when backend API is ready
  // ============================================================
  // return api.get('/posts', { params: { category, search, page, limit } });

  // === Fallback: local filtering with pagination ===
  let results = [...localPosts];

  if (category && category !== 'All') {
    results = results.filter((p) => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
    );
  }

  const total = results.length;
  const start = (page - 1) * limit;
  const paginated = results.slice(start, start + limit);

  await new Promise((resolve) => setTimeout(resolve, 300));

  return { posts: paginated, total, page };
}

/**
 * fetchPostBySlug — Get a single blog post by slug
 *
 * @param {string} slug — Post slug
 * @returns {Promise<object|null>} — Post object or null
 *
 * Called from: BlogModal component
 */
export async function fetchPostBySlug(slug) {
  // ============================================================
  // TODO: Uncomment when backend API is ready
  // ============================================================
  // return api.get(`/posts/${slug}`);

  const post = localPosts.find((p) => p.slug === slug);
  return post || null;
}
