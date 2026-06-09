/*
 * skills.js — Skills & Expertise Data
 *
 * Contains the skill categories and individual skills shown in the Skills section.
 *
 * IMPORTANT: This is static data. When connected to a backend CMS:
 *   The skills section can fetch from an API endpoint instead.
 *
 * Each skill has: name, level (1-5), and optional icon name.
 *
 * Called from: Skills section component
 */

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      { name: "React", level: 5 },
      { name: "JavaScript (ES6+)", level: 5 },
      { name: "TypeScript", level: 4 },
      { name: "Next.js", level: 4 },
      { name: "Tailwind CSS", level: 5 },
      { name: "HTML / CSS", level: 5 },
      { name: "Vue.js", level: 3 },
      { name: "Framer Motion", level: 3 },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: [
      { name: "Node.js", level: 5 },
      { name: "Express", level: 5 },
      { name: "Python", level: 4 },
      { name: "REST API Design", level: 5 },
      { name: "GraphQL", level: 3 },
      { name: "Socket.io", level: 4 },
      { name: "Authentication (JWT/OAuth)", level: 5 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { name: "PostgreSQL", level: 5 },
      { name: "MongoDB", level: 4 },
      { name: "Redis", level: 4 },
      { name: "SQL", level: 5 },
      { name: "Firebase Firestore", level: 3 },
    ],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    skills: [
      { name: "Git / GitHub", level: 5 },
      { name: "Docker", level: 4 },
      { name: "CI/CD (GitHub Actions)", level: 4 },
      { name: "AWS (EC2, S3, Lambda)", level: 3 },
      { name: "Vercel / Netlify", level: 5 },
      { name: "Linux / Bash", level: 4 },
    ],
  },
];

export default skillCategories;
