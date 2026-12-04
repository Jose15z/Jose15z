/**
 * Single source of truth for personal details and external links.
 * Edit these values to update the whole site.
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Jose Manuel Rodriguez Ospina",
  shortName: "Jose Manuel",
  monogram: "JM",
  role: "Software Engineer",
  title: "Jose Manuel Rodriguez Ospina | Software Engineer",
  description:
    "Jose Manuel Rodriguez Ospina is a Software Engineer focused on backend development, full-stack applications, and AI-powered software. Explore selected projects, engineering experience, and technical work.",
  url: resolveSiteUrl(),
  location: "Armenia, Quindío, Colombia",
  coordinates: "4.5339° N, 75.6811° W",
  timezone: "UTC−5",
  email: "rodriguezospinajosemanuel@gmail.com",
  github: "https://github.com/Jose15z",
  linkedin: "https://www.linkedin.com/in/jose-manuel-rodriguez-ospina-918b8a356/",
  resume: "/documents/Jose_Manuel_Rodriguez_Ospina_Resume.pdf",
  photo: "/images/profile/jose-manuel.webp",
  avatar: "/images/profile/avatar.webp",
} as const;
