/*
 * projects.js — Static Project Data
 *
 * Contains the project list used by the Projects section.
 *
 * IMPORTANT: This is STATIC mock data. When the backend is ready:
 *   1. Delete or comment out this file
 *   2. The service layer (src/services/projectService.js) will fetch from API
 *   3. Use the useApi hook to consume projectService endpoints
 *
 * Data shape mirrors the expected API response format.
 * Fields: id, title, slug, description, longDescription, image, technologies,
 *         category, status, liveUrl, githubUrl, challenges, solutions, date
 *
 * Called from: Projects section component
 */

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    slug: 'ecommerce-platform',
    description:
      'A full-featured e-commerce platform with cart, checkout, payments, and admin dashboard.',
    longDescription:
      'Built from the ground up, this platform handles product management, user authentication, shopping cart persistence, Stripe payment integration, order tracking, and a comprehensive admin dashboard with analytics. The frontend uses React with server-side rendering for SEO, while the backend is a Node.js REST API.',
    image: null,
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    category: 'Full Stack',
    status: 'Production',
    liveUrl: '',
    githubUrl: '',
    challenges: [
      'Handling real-time inventory updates across multiple sessions',
      'Implementing secure payment flow with Stripe webhooks',
      'Optimizing database queries for product search with 10k+ products',
    ],
    solutions: [
      'Used WebSockets for real-time stock synchronization',
      'Implemented idempotency keys for duplicate payment prevention',
      'Added PostgreSQL full-text search with GIN indexes',
    ],
    date: '2025-08-15',
  },
  {
    id: 2,
    title: 'Task Management Dashboard',
    slug: 'task-management-dashboard',
    description:
      'Kanban-style project management tool with drag-and-drop, real-time collaboration, and reporting.',
    longDescription:
      'A Trello-inspired project management application featuring drag-and-drop task boards, real-time collaboration via WebSockets, team management, file attachments, activity logging, and visual burndown charts. Built with a focus on performance and accessibility.',
    image: null,
    technologies: ['React', 'Socket.io', 'MongoDB', 'Tailwind CSS', 'DnD Kit'],
    category: 'Full Stack',
    status: 'Live',
    liveUrl: '',
    githubUrl: '',
    challenges: [
      'Synchronizing drag-and-drop state across multiple users in real time',
      'Designing an accessible drag-and-drop interface for keyboard users',
    ],
    solutions: [
      'Used Operational Transformation (OT) for conflict-free state sync',
      'Implemented custom DnD with full keyboard support and ARIA attributes',
    ],
    date: '2025-05-20',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    slug: 'weather-dashboard',
    description:
      'Real-time weather app with 7-day forecasts, interactive maps, and location-based alerts.',
    longDescription:
      'A weather application that provides real-time conditions, hourly and 7-day forecasts, interactive radar maps, severe weather alerts, and location-based auto-detection. Uses the OpenWeatherMap API with client-side caching for performance.',
    image: null,
    technologies: ['React', 'OpenWeatherMap API', 'Chart.js', 'Geolocation API'],
    category: 'Frontend',
    status: 'Personal',
    liveUrl: '',
    githubUrl: '',
    challenges: [
      'Handling API rate limits while maintaining fresh data',
      'Accurate geolocation fallback when user denies permission',
    ],
    solutions: [
      'Implemented service worker with stale-while-revalidate caching strategy',
      'Used IP-based geolocation as fallback with country-level accuracy',
    ],
    date: '2025-02-10',
  },
  {
    id: 4,
    title: 'REST API Gateway',
    slug: 'rest-api-gateway',
    description:
      'High-performance API gateway with rate limiting, authentication, caching, and logging.',
    longDescription:
      'A production-grade API gateway built in Node.js that handles request routing, JWT and OAuth2 authentication, rate limiting per client, response caching with Redis, structured logging, and request/response transformation. Designed for microservices architectures.',
    image: null,
    technologies: ['Node.js', 'Express', 'Redis', 'JWT', 'Docker'],
    category: 'Backend',
    status: 'Production',
    liveUrl: '',
    githubUrl: '',
    challenges: [
      'Implementing distributed rate limiting without a single point of failure',
      'Graceful degradation when upstream services are unavailable',
    ],
    solutions: [
      'Used Redis cluster with consistent hashing for rate limit data',
      'Implemented circuit breaker pattern with automatic recovery',
    ],
    date: '2024-11-05',
  },
  {
    id: 5,
    title: 'Recipe Finder Mobile App',
    slug: 'recipe-finder',
    description:
      'React Native app for discovering recipes by ingredients, dietary restrictions, and cuisine.',
    longDescription:
      'A cross-platform mobile application that helps users discover recipes based on ingredients they have at home. Features include ingredient-based search, dietary filtering (vegan, gluten-free, etc.), step-by-step cooking mode, meal planning calendar, and a smart shopping list generator.',
    image: null,
    technologies: ['React Native', 'Firebase', 'Spoonacular API', 'Redux'],
    category: 'Frontend',
    status: 'Personal',
    liveUrl: '',
    githubUrl: '',
    challenges: [
      'Optimizing image loading and caching on low-end mobile devices',
      'Implementing offline-first architecture for recipe viewing',
    ],
    solutions: [
      'Used progressive JPEG loading with FastImage library',
      'AsyncStorage with sync validation on connectivity restore',
    ],
    date: '2024-07-22',
  },
  {
    id: 6,
    title: 'Analytics Dashboard',
    slug: 'analytics-dashboard',
    description:
      'Real-time business analytics dashboard with customizable charts, filters, and exports.',
    longDescription:
      'A comprehensive analytics dashboard for business metrics including revenue tracking, user growth, engagement metrics, and custom report generation. Features interactive charts with drill-down capability, date range filtering, data export (CSV/PDF), and scheduled report emails.',
    image: null,
    technologies: ['React', 'D3.js', 'Node.js', 'PostgreSQL', 'WebSockets'],
    category: 'Full Stack',
    status: 'Production',
    liveUrl: '',
    githubUrl: '',
    challenges: [
      'Rendering large datasets (100k+ points) without freezing the UI',
      'Designing a query system for ad-hoc custom reports',
    ],
    solutions: [
      'Used Web Workers for data processing + canvas-based D3.js rendering',
      'Built a DSL-based query builder that generates optimized SQL',
    ],
    date: '2024-03-15',
  },
];

export default projects;
