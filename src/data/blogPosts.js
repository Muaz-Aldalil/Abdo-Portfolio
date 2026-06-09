/*
 * blogPosts.js — Blog Posts Data
 *
 * Static blog data for the Blog section.
 * When connected to a backend, replace this with API calls via blogService.js.
 *
 * Shape mirrors expected API response: id, title, slug, summary, content,
 * image, category, date, readingTime, author.
 *
 * Called from: Blog section component
 */

const blogPosts = [
  {
    id: 1,
    title: 'Building Performant React Applications in 2025',
    slug: 'performant-react-2025',
    summary:
      'A deep dive into modern React performance patterns: server components, streaming SSR, automatic batching, and the new compiler.',
    content: `
## Introduction

React continues to evolve rapidly. In 2025, building performant applications means leveraging the new React compiler, server components, and streaming SSR. Let's explore the patterns that make a difference.

## Key Performance Patterns

### 1. React Server Components (RSC)

Server Components reduce the client-side bundle by moving rendering to the server. Use them for data fetching, static content, and any component that doesn't need interactivity.

### 2. The React Compiler

The new compiler automatically memoizes components and hooks. No more useMemo and useCallback everywhere — the compiler handles it.

### 3. Streaming SSR

With streaming, the server sends HTML as it's ready, improving Time to First Byte and First Contentful Paint.

## Conclusion

React in 2025 is faster out of the box, but understanding these patterns helps you make architectural decisions that scale.
    `.trim(),
    image: null,
    category: 'React',
    date: '2025-08-10',
    readingTime: '8 min read',
    author: 'Abdo',
  },
  {
    id: 2,
    title: 'The Complete Guide to Tailwind CSS v4',
    slug: 'tailwind-css-v4-guide',
    summary:
      'Everything new in Tailwind CSS v4: the new engine, CSS-first configuration, and improved DX.',
    content: `
## What's New in Tailwind v4

Tailwind CSS v4 is a complete rewrite with a focus on performance and developer experience.

### CSS-First Configuration

Gone is the tailwind.config.js file. Configuration is now done entirely in CSS using @theme directives:

\\\`\\\`\\\`css
@theme {
  --color-primary: #6366f1;
  --font-display: 'Syne', sans-serif;
}
\\\`\\\`\\\`

### New Engine

The new engine is written in Rust and is 10x faster than v3 for large projects.

### Conclusion

Tailwind v4 is a significant upgrade. The migration is straightforward for most projects.
    `.trim(),
    image: null,
    category: 'CSS',
    date: '2025-06-22',
    readingTime: '6 min read',
    author: 'Abdo',
  },
  {
    id: 3,
    title: 'Designing APIs That Developers Love',
    slug: 'designing-apis-developers-love',
    summary:
      'Principles for building RESTful APIs that are intuitive, consistent, and a joy to integrate with.',
    content: `
## Why API Design Matters

A well-designed API reduces integration time, minimizes bugs, and creates a better developer experience.

### Principles

1. **Consistency** — Use the same naming conventions, error formats, and pagination patterns everywhere.
2. **Progressive Disclosure** — Simple things should be simple; complex things should be possible.
3. **Good Error Messages** — Every error response should include what went wrong and how to fix it.
4. **Idempotency** — Safe to retry requests without side effects.

### Example Error Response

\\\`\\\`\\\`json
{
  "error": "validation_error",
  "message": "Email is required",
  "field": "email",
  "code": "REQUIRED_FIELD"
}
\\\`\\\`\\\`

### Conclusion

Good API design is an investment that pays for itself many times over in developer productivity.
    `.trim(),
    image: null,
    category: 'Backend',
    date: '2025-04-15',
    readingTime: '10 min read',
    author: 'Abdo',
  },
  {
    id: 4,
    title: 'State Management in 2025: What Should You Use?',
    slug: 'state-management-2025',
    summary:
      'A practical guide to choosing the right state management approach for your React application.',
    content: `
## The State of State Management

In 2025, the answer to "what should I use for state management?" is more nuanced than ever.

### Server State → TanStack Query

For data from your API, TanStack Query (formerly React Query) is the standard. It handles caching, refetching, pagination, and optimistic updates.

### Global UI State → Zustand or Context

For app-wide UI state (theme, auth, modals), Zustand is lightweight and TypeScript-friendly. For simple cases, React Context works fine.

### URL State → useSearchParams

Filters, pagination, and search queries belong in the URL. useSearchParams keeps them bookmarkable and shareable.

### Local State → useState / useReducer

For component-local state, useState and useReducer are all you need.

## Conclusion

Don't over-engineer. Start with the simplest solution and add complexity only when you need it.
    `.trim(),
    image: null,
    category: 'React',
    date: '2025-02-28',
    readingTime: '7 min read',
    author: 'Abdo',
  },
];

export default blogPosts;
