/*
 * certificates.js — Certifications Data
 *
 * Static data for the Certificates section.
 * When connected to a backend, replace this with API calls via certificateService.js.
 *
 * Called from: Certificates section component
 */

const certificates = [
  {
    id: 1,
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2025-03-15',
    image: null,
    verificationUrl: 'https://example.com/verify/aws-sa',
  },
  {
    id: 2,
    title: 'Meta Front-End Developer',
    issuer: 'Meta (Coursera)',
    date: '2024-10-20',
    image: null,
    verificationUrl: 'https://example.com/verify/meta-fe',
  },
  {
    id: 3,
    title: 'Google Cloud Digital Leader',
    issuer: 'Google Cloud',
    date: '2024-06-10',
    image: null,
    verificationUrl: 'https://example.com/verify/gcp-dl',
  },
  {
    id: 4,
    title: 'MongoDB Associate Developer',
    issuer: 'MongoDB University',
    date: '2023-12-05',
    image: null,
    verificationUrl: 'https://example.com/verify/mdb-dev',
  },
];

export default certificates;
