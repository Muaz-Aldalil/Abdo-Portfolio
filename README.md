# Abdo

Personal portfolio website built with React + Vite + Tailwind CSS.

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, About, Skills, Projects, Certificates, Blog, Contact
│   └── ui/           # Button, Card, Modal, Skeleton, Toast, EmptyState, ErrorBoundary, ThemeToggle
├── contexts/         # ThemeContext (dark/light mode)
├── data/             # Static data (skills, certificates)
├── hooks/            # useApi, useScrollTo, useInView, useAnalytics
├── services/         # apiClient, projectService, blogService, contactService
├── utils/            # helpers, validators
├── App.jsx
├── main.jsx
└── index.css         # Global styles, theme tokens, utility overrides
```

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Test

```bash
npm test
```

## Connect to Backend

Set your API URL in `.env`:

```env
VITE_API_URL=http://localhost:4000/api/v1
```

Then uncomment the API call lines in the service files under `src/services/`.

## Analytics

Set your Google Analytics measurement ID in `.env`:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Analytics auto-activates when the env variable is present.

## Theme

Dark/light mode toggle in the navbar. Preference is persisted in `localStorage` and respects `prefers-color-scheme` on first visit.

Customize colors in `src/index.css` under the `:root` (light) and `.dark` blocks.

## Deployment

The project builds to a `dist/` folder. Deploy to any static host (Netlify, Vercel, Cloudflare Pages, etc.).

A `public/404.html` is included for SPA fallback routing.
