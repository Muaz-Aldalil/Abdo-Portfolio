/*
 * Blog.jsx — Blog / Articles Section
 *
 * Displays a grid of blog post cards with category filtering and search.
 * Handles all 3 data states: Loading, Error, Empty.
 *
 * Where used: App.jsx — rendered as the fifth section after Certificates
 * Calls: useApi hook, fetchPosts service, Card component, Skeleton, EmptyState
 *
 * States:
 *   Loading: Shows skeleton card placeholders
 *   Error:   Shows error message with retry button
 *   Empty:   Shows EmptyState with clear-filters action
 *   Success: Renders blog post cards
 *
 * Ready for backend:
 *   fetchPosts() in src/services/blogService.js ready for API integration.
 *   Supports pagination, category filtering, and search query params.
 */

import { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { useInView } from '../../hooks/useInView';
import { fetchPosts } from '../../services/blogService';
import Card from '../ui/Card';
import Skeleton from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import { formatDate, truncate } from '../../utils/helpers';

const CATEGORIES = ['All', 'React', 'CSS', 'Backend'];

/**
 * BlogCard — Individual blog post card
 *
 * Shows cover image, title, summary, category, date, and reading time.
 * Clicking opens the BlogModal with full article content.
 *
 * @param {object} post — Blog post data object
 * @param {Function} onSelect — Callback when card is clicked (opens modal)
 */
function BlogCard({ post, onSelect }) {
  return (
    <Card onClick={() => onSelect(post)}>
      {/* === Cover image placeholder === */}
      <div className="h-44 bg-gradient-to-br from-slate-700/80 to-slate-800 flex items-center justify-center transition-all duration-300 group-hover:from-primary-700/30 group-hover:to-slate-800">
        {post.image ? (
          <img
            src={post.image}
            alt={`${post.title} cover`}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            loading="lazy"
            width={400}
            height={225}
          />
        ) : (
          <svg className="h-8 w-8 text-slate-600 transition-all duration-300 group-hover:text-slate-500 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
        )}
      </div>

      <div className="p-5">
        {/* === Category + Date === */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-primary-400 bg-primary-500/10 px-2 py-0.5 rounded-full transition-all duration-200 group-hover:bg-primary-500/20 group-hover:scale-105 inline-block">
            {post.category}
          </span>
          <span className="text-xs text-slate-500">{formatDate(post.date)}</span>
        </div>

        <h3 className="text-lg font-display font-semibold text-slate-100 mb-2 line-clamp-2 transition-colors duration-200 group-hover:text-primary-400">
          {post.title}
        </h3>

        <p className="text-sm text-slate-400 mb-3 line-clamp-3">
          {truncate(post.summary, 150)}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{post.author}</span>
          <span>{post.readingTime}</span>
        </div>
      </div>
    </Card>
  );
}

export default function Blog({ onSelectPost }) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  // === Fetch posts with current filters ===
  const { data, loading, error, refetch } = useApi(
    () => fetchPosts({ category, search }),
    [category, search]
  );

  const posts = data?.posts || [];
  const totalPosts = data?.total || 0;

  return (
    <section id="blog" ref={ref} className="section-padding bg-slate-900/30">
      <div className="section-container">
        {/* === Section Header === */}
        <div
          className={`text-center mb-12 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-heading">Blog & Articles</h2>
          <p className="section-subheading mx-auto">
            Thoughts on web development, architecture, and best practices.
          </p>
        </div>

        {/* === Filters === */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 transition-all duration-500 ease-out delay-200 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter posts by category">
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

          <div className="relative w-full sm:w-auto">
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 px-4 py-2 pl-10 text-sm bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
              aria-label="Search articles"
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

        {/* === Content: Loading / Error / Empty / Grid === */}
        <div className="min-h-[300px]">
          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Skeleton variant="card" count={3} />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-red-400 mb-4">
                <svg className="h-12 w-12 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              </div>
              <h3 className="text-lg font-display font-semibold text-slate-300">
                Failed to load articles
              </h3>
              <p className="text-sm text-slate-500 mt-1 mb-4">{error}</p>
              <button
                onClick={refetch}
                className="px-4 py-2 text-sm font-medium text-primary-400 hover:text-primary-300 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && posts.length === 0 && (
            <EmptyState
              title="No articles found"
              description={search ? 'Try a different search term.' : 'No articles in this category yet. Check back soon!'}
              actionLabel={search || category !== 'All' ? 'Clear filters' : undefined}
              onAction={() => {
                setSearch('');
                setCategory('All');
              }}
            />
          )}

          {/* Grid */}
          {!loading && !error && posts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, index) => (
                <div
                  key={post.id}
                  className={`transition-all duration-500 ease-out ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${(index % 3) * 100}ms` }}
                >
                  <BlogCard post={post} onSelect={onSelectPost} />
                </div>
              ))}
            </div>
          )}

          {/* === Results count === */}
          {!loading && !error && totalPosts > 0 && (
            <p className="text-center text-sm text-slate-500 mt-8">
              Showing {posts.length} of {totalPosts} articles
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
