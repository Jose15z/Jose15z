import type { L } from "@/lib/i18n";

export type Experience = {
  id: string;
  role: L;
  org: string;
  orgNote?: L;
  start: L;
  end: L | null;
  type: L;
  summary: L;
  points: L[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    id: "outlier",
    role: { en: "AI Code Reviewer & Model Evaluator", es: "Revisor de código con IA y evaluador de modelos" },
    org: "Outlier AI",
    orgNote: { en: "Scale AI", es: "Scale AI" },
    start: { en: "Apr 2025", es: "abr. 2025" },
    end: { en: "Sep 2026", es: "sep. 2026" },
    type: { en: "Remote contract", es: "Contrato remoto" },
    summary: {
      en: "Worked on AI training and software-engineering evaluation projects: reviewing AI-generated code, assessing technical implementations and giving structured engineering feedback that shapes how models write software.",
      es: "Trabajé en proyectos de entrenamiento de IA y evaluación de ingeniería de software: revisando código generado por IA, evaluando implementaciones técnicas y dando retroalimentación estructurada que influye en cómo los modelos escriben software.",
    },
    points: [
      {
        en: "Reviewed Python, JavaScript and Java solutions for bugs, incorrect logic, architectural weaknesses and unmet requirements.",
        es: "Revisé soluciones en Python, JavaScript y Java buscando errores, lógica incorrecta, debilidades de arquitectura y requisitos no cumplidos.",
      },
      {
        en: "Assessed code and model responses against technical rubrics, and helped refine the prompts and evaluation criteria used in code-review workflows.",
        es: "Evalué código y respuestas de modelos frente a rúbricas técnicas, y ayudé a refinar los prompts y criterios de evaluación de los flujos de revisión.",
      },
      {
        en: "Wrote clear, detailed feedback in English explaining what was wrong, why, and how to correct it.",
        es: "Escribí retroalimentación clara y detallada en inglés explicando qué estaba mal, por qué y cómo corregirlo.",
      },
      {
        en: "Worked across different programming environments and repositories, reading unfamiliar code quickly and critically.",
        es: "Trabajé en distintos entornos y repositorios, leyendo código desconocido de forma rápida y crítica.",
      },
    ],
    tags: ["Code review", "LLM evaluation", "Python", "JavaScript", "Java", "Rubric design", "Technical writing"],
  },
  {
    id: "independent",
    role: { en: "Independent Software Development", es: "Desarrollo de software independiente" },
    org: "Personal & academic projects",
    start: { en: "2025", es: "2025" },
    end: null,
    type: { en: "Self-directed", es: "Autodirigido" },
    summary: {
      en: "Designing, building and shipping my own products end to end — from data model and API to interface, tests and deployment.",
      es: "Diseño, construyo y publico mis propios productos de principio a fin: desde el modelo de datos y la API hasta la interfaz, las pruebas y el despliegue.",
    },
    points: [
      {
        en: "Shipped full-stack products to production on Vercel, Render and Neon — MacroMate, Couples Tracker, SGA and BikeGO are live.",
        es: "Llevé productos full-stack a producción en Vercel, Render y Neon: MacroMate, Couples Tracker, SGA y BikeGO están en línea.",
      },
      {
        en: "Built REST APIs with authentication and authorization in Spring Boot and FastAPI, and integrated external services like Gemini and OpenFoodFacts.",
        es: "Construí APIs REST con autenticación y autorización en Spring Boot y FastAPI, e integré servicios externos como Gemini y OpenFoodFacts.",
      },
      {
        en: "Designed relational schemas with versioned migrations, and tested them with JUnit, Testcontainers and browser end-to-end suites.",
        es: "Diseñé esquemas relacionales con migraciones versionadas y los probé con JUnit, Testcontainers y suites end-to-end en navegador.",
      },
    ],
    tags: ["Product development", "APIs", "Databases", "Deployment", "Testing", "Ownership"],
  },
];

export const education = {
  degree: { en: "B.Sc. Systems and Computing Engineering", es: "Ingeniería de Sistemas y Computación" },
  school: "Universidad del Quindío",
  period: { en: "Expected December 2028", es: "Grado previsto: diciembre de 2028" },
};

export type Certification = {
  id: string;
  name: L;
  issuer: string;
  issued: L;
  expires?: L;
  url?: string;
};

export const certifications: Certification[] = [
  {
    id: "devsenior-fullstack",
    name: { en: "Full Stack Empresarial con Spring Boot y Angular", es: "Full Stack Empresarial con Spring Boot y Angular" },
    issuer: "Dev Senior Code",
    issued: { en: "Aug 2025", es: "ago. 2025" },
  },
  {
    id: "hubspot-inbound-sales",
    name: { en: "Inbound Sales", es: "Inbound Sales (ventas inbound)" },
    issuer: "HubSpot Academy",
    issued: { en: "Nov 2026", es: "nov. 2026" },
    expires: { en: "Dec 2028", es: "dic. 2028" },
    url: "/documents/HubSpot_Inbound_Sales_Certificate.pdf",
  },
];
