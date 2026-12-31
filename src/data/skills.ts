import type { L } from "@/lib/i18n";

export type SkillCategory = "languages" | "backend" | "frontend" | "data" | "infra" | "ai";

export const categories: { id: SkillCategory; label: L }[] = [
  { id: "languages", label: { en: "Languages", es: "Lenguajes" } },
  { id: "backend", label: { en: "Backend", es: "Backend" } },
  { id: "frontend", label: { en: "Frontend", es: "Frontend" } },
  { id: "data", label: { en: "Databases", es: "Bases de datos" } },
  { id: "infra", label: { en: "Tools & Infra", es: "Herramientas e infra" } },
  { id: "ai", label: { en: "AI & Data", es: "IA y datos" } },
];

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;
  /** Project slugs where this technology is verifiably used in the repository. */
  projects: string[];
  /** Other skills it is directly connected to. */
  related: string[];
  note?: L;
};

export const skills: Skill[] = [
  // Languages
  { id: "java", name: "Java", category: "languages", projects: ["couplestracker", "bikego", "tech-park", "sga"], related: ["spring", "junit"] },
  { id: "python", name: "Python", category: "languages", projects: ["macro-garden", "drift-detector"], related: ["fastapi"] },
  { id: "javascript", name: "JavaScript", category: "languages", projects: ["macro-garden", "tech-park"], related: ["react"] },
  { id: "typescript", name: "TypeScript", category: "languages", projects: ["couplestracker", "bikego", "sga"], related: ["react"] },
  { id: "csharp", name: "C#", category: "languages", projects: ["al-rescate"], related: ["unity"] },
  {
    id: "elixir",
    name: "Elixir",
    category: "languages",
    projects: [],
    related: [],
    note: { en: "University coursework exercises.", es: "Ejercicios del curso en la universidad." },
  },
  // Backend
  { id: "spring", name: "Spring Boot", category: "backend", projects: ["couplestracker", "bikego", "tech-park", "sga"], related: ["java", "security", "postgres", "rest"] },
  { id: "fastapi", name: "FastAPI", category: "backend", projects: ["macro-garden"], related: ["python", "rest", "postgres"] },
  { id: "rest", name: "REST APIs", category: "backend", projects: ["macro-garden", "couplestracker", "bikego", "tech-park", "sga"], related: ["spring", "fastapi"] },
  { id: "security", name: "Auth · JWT · tokens", category: "backend", projects: ["couplestracker", "sga", "macro-garden"], related: ["spring"] },
  { id: "ddd", name: "Domain-Driven Design", category: "backend", projects: ["sga"], related: ["spring", "java"] },
  { id: "unity", name: "Unity", category: "backend", projects: ["al-rescate"], related: ["csharp"], note: { en: "Game engine.", es: "Motor de videojuegos." } },
  // Frontend
  { id: "react", name: "React", category: "frontend", projects: ["macro-garden", "couplestracker", "bikego", "tech-park", "sga"], related: ["typescript", "javascript", "css"] },
  { id: "css", name: "HTML & CSS", category: "frontend", projects: ["macro-garden", "couplestracker", "bikego", "tech-park", "sga"], related: ["react"] },
  // Databases
  { id: "postgres", name: "PostgreSQL", category: "data", projects: ["macro-garden", "couplestracker", "tech-park", "sga"], related: ["flyway", "neon", "spring"] },
  { id: "neon", name: "Neon", category: "data", projects: ["macro-garden", "sga"], related: ["postgres"] },
  { id: "flyway", name: "Flyway", category: "data", projects: ["couplestracker"], related: ["postgres"] },
  { id: "h2", name: "H2 / SQLite", category: "data", projects: ["bikego", "sga", "macro-garden"], related: ["postgres"] },
  // Infra
  { id: "docker", name: "Docker", category: "infra", projects: ["couplestracker", "tech-park", "sga"], related: ["postgres", "render"] },
  { id: "git", name: "Git & GitHub", category: "infra", projects: ["macro-garden", "couplestracker", "bikego", "al-rescate", "drift-detector", "tech-park", "sga"], related: ["vercel"] },
  { id: "vercel", name: "Vercel", category: "infra", projects: ["macro-garden", "couplestracker", "sga"], related: ["react"] },
  { id: "render", name: "Render", category: "infra", projects: ["macro-garden", "sga"], related: ["docker"] },
  { id: "junit", name: "JUnit & Testcontainers", category: "infra", projects: ["couplestracker", "bikego", "tech-park", "sga"], related: ["java"] },
  // AI & Data
  { id: "gemini", name: "Gemini API", category: "ai", projects: ["macro-garden"], related: ["python", "fastapi"] },
  {
    id: "llmeval",
    name: "LLM evaluation",
    category: "ai",
    projects: [],
    related: ["python", "javascript", "java"],
    note: { en: "Professional work at Outlier AI.", es: "Trabajo profesional en Outlier AI." },
  },
  {
    id: "prompting",
    name: "Prompt engineering",
    category: "ai",
    projects: ["macro-garden"],
    related: ["llmeval", "gemini"],
    note: { en: "Also refined evaluation prompts at Outlier AI.", es: "También refiné prompts de evaluación en Outlier AI." },
  },
  { id: "monitoring", name: "Data monitoring", category: "ai", projects: ["drift-detector"], related: ["python"] },
];
