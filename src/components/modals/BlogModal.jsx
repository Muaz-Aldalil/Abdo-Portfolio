/*
 * BlogModal.jsx — Blog Post Detail Modal
 *
 * Full modal displaying a blog post with rich typography, code blocks,
 * metadata, and reading progress indicator.
 *
 * Where used: App.jsx — rendered conditionally when a blog post is selected
 * Calls: useApi hook, fetchPostBySlug service, Modal component
 *
 * States:
 *   Loading: Skeleton placeholders
 *   Error:   Inline error with retry
 *   Not Found: Friendly message
 *   Success: Full article with formatting
 *
 * Props:
 *   slug — string | null
 *   onClose — Function
 */

import DOMPurify from 'dompurify';
import { useApi } from '../../hooks/useApi';
import { fetchPostBySlug } from '../../services/blogService';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';
import { formatDate } from '../../utils/helpers';

/**
 * PostBody — Render markdown-like content as HTML
 *
 * Simple markdown-to-HTML converter for code blocks, headings, lists.
 *
 * NOTE: For production, replace with a proper markdown renderer
 * (marked, react-markdown) when user-generated content is involved.
 * This basic renderer supports the format used in static blog data.
 *
 * @param {string} content — Raw markdown string
 * @returns {JSX.Element} — Rendered HTML
 */
function PostBody({ content }) {
  if (!content) {
    return <p className="text-slate-500 italic">No content available.</p>;
  }

  // === Split by code blocks first ===
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="prose prose-invert max-w-none space-y-4">
      {parts.map((part, i) => {
        if (part.startsWith('```')) {
          // === Code block ===
          const code = part.replace(/```\w*\n?/, '').replace(/```$/, '').trim();
          return (
            <pre
              key={i}
              className="bg-slate-950 border border-slate-700 rounded-lg p-4 overflow-x-auto text-sm text-slate-200 font-mono leading-relaxed"
            >
              <code>{code}</code>
            </pre>
          );
        }

        // === Regular content — split by double newlines (paragraphs) ===
        return part.split(/\n\n+/).map((block, j) => {
          const trimmed = block.trim();
          if (!trimmed) return null;

          // === Headings ===
          if (trimmed.startsWith('### ')) {
            return (
              <h3 key={`${i}-${j}`} className="text-xl font-display font-semibold text-slate-100 mt-6 mb-3">
                {trimmed.replace('### ', '')}
              </h3>
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <h2 key={`${i}-${j}`} className="text-2xl font-display font-semibold text-slate-100 mt-8 mb-4">
                {trimmed.replace('## ', '')}
              </h2>
            );
          }
          if (trimmed.startsWith('# ')) {
            return (
              <h1 key={`${i}-${j}`} className="text-3xl font-display font-bold text-slate-100 mt-8 mb-4">
                {trimmed.replace('# ', '')}
              </h1>
            );
          }

          // === Unordered lists ===
          if (trimmed.split('\n').every((line) => line.trim().startsWith('- '))) {
            return (
              <ul key={`${i}-${j}`} className="list-disc list-inside space-y-1 text-slate-400">
                {trimmed.split('\n').map((line, k) => (
                  <li key={k}>{line.replace(/^- /, '')}</li>
                ))}
              </ul>
            );
          }

          // === Ordered lists ===
          if (trimmed.split('\n').every((line) => /^\d+\.\s/.test(line.trim()))) {
            return (
              <ol key={`${i}-${j}`} className="list-decimal list-inside space-y-1 text-slate-400">
                {trimmed.split('\n').map((line, k) => (
                  <li key={k}>{line.replace(/^\d+\.\s/, '')}</li>
                ))}
              </ol>
            );
          }

          // === Regular paragraph (with inline bold support) ===
          const withBold = trimmed.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-200 font-semibold">$1</strong>');
          const sanitized = DOMPurify.sanitize(withBold);
          return (
            <p
              key={`${i}-${j}`}
              className="text-slate-400 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: sanitized }}
            />
          );
        });
      })}
    </div>
  );
}

export default function BlogModal({ slug, onClose }) {
  const { data: post, loading, error, refetch } = useApi(
    () => (slug ? fetchPostBySlug(slug) : Promise.resolve(null)),
    [slug],
    { enabled: !!slug }
  );

  return (
    <Modal isOpen={!!slug} onClose={onClose} title={post?.title || 'Article'} size="xl">
      {/* Loading */}
      {loading && (
        <div className="space-y-4">
          <Skeleton variant="text" className="h-8 w-3/4" />
          <Skeleton variant="text" className="h-4 w-1/2" />
          <Skeleton variant="card" className="h-48" />
          <Skeleton variant="text" count={6} />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center py-10">
          <p className="text-red-400 mb-3">{error}</p>
          <Button variant="outline" size="sm" onClick={refetch}>
            Retry
          </Button>
        </div>
      )}

      {/* Not Found */}
      {!loading && !error && slug && !post && (
        <div className="text-center py-10">
          <p className="text-slate-400">Article not found.</p>
          <p className="text-sm text-slate-500 mt-1">It may have been removed or the link is incorrect.</p>
        </div>
      )}

      {/* Success */}
      {!loading && !error && post && (
        <div className="space-y-6">
          {/* === Cover image === */}
          {post.image && (
            <img
              src={post.image}
              alt={`${post.title} cover`}
              className="w-full rounded-xl aspect-video object-cover"
              loading="lazy"
              width={800}
              height={450}
            />
          )}

          {/* === Metadata === */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
              {post.category}
            </span>
            <span className="text-slate-500">{formatDate(post.date)}</span>
            <span className="text-slate-500">&middot;</span>
            <span className="text-slate-500">{post.readingTime}</span>
            <span className="text-slate-500">&middot;</span>
            <span className="text-slate-500">By {post.author}</span>
          </div>

          {/* === Article body === */}
          <PostBody content={post.content} />

          {/* === Share / Back actions === */}
          <div className="pt-6 border-t border-slate-700/50 flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={onClose}>
              &larr; Back to articles
            </Button>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                }}
                className="px-3 py-1.5 text-sm text-slate-400 hover:text-slate-100 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer"
                aria-label="Copy article link"
              >
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
