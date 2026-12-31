/** The resume, word for word, as published in /documents/Jose_Manuel_Rodriguez_Ospina_Resume.pdf. */

export type ResumeEntry = {
  title: string;
  meta: string[];
  link?: { label: string; href: string };
  date?: string;
  stack?: string;
  bullets: string[];
};

export const resume = {
  name: "JOSE MANUEL RODRIGUEZ OSPINA",
  headline: ["Junior Software Engineer", "Java & Spring Boot"],
  location: ["Armenia, Colombia (UTC-5)", "Open to remote roles with US-hour overlap"],
  contact: [
    { label: "rodriguezospinajosemanuel@gmail.com", href: "mailto:rodriguezospinajosemanuel@gmail.com" },
    { label: "+57 314 416 6470", href: "tel:+573144166470" },
    { label: "GitHub", href: "https://github.com/Jose15z" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jose-manuel-rodriguez-ospina-918b8a356/" },
  ],
  profile:
    "Systems and Computing Engineering student with professional code-review experience at Outlier AI. Focused on Java and Spring Boot backends, with project work in API security, concurrent transactions and automated testing. Also builds and deploys React and FastAPI applications.",
  skills: [
    { label: "Backend", lines: ["Java 17/21, Spring Boot, Spring Security, Spring Data JPA, Python, FastAPI, REST APIs"] },
    { label: "Databases", lines: ["PostgreSQL, SQL, Flyway, H2, SQLite"] },
    { label: "Frontend", lines: ["React, Angular (coursework), TypeScript, JavaScript, HTML, CSS"] },
    { label: "Testing & tools", lines: ["JUnit, Testcontainers, Vitest, Docker, Git, Maven, Gradle, Vercel, Render"] },
    { label: "Concepts", lines: ["OOP, SOLID, design patterns, data structures, algorithms, concurrency"] },
    { label: "Sales", lines: ["Inbound sales methodology, prospect identification, buyer discovery"] },
    {
      label: "Certifications",
      lines: [
        "Full Stack Empresarial con Spring Boot y Angular | Dev Senior Code | Aug 2025",
        "Inbound Sales | HubSpot Academy | Nov 2026",
      ],
    },
  ],
  experience: [
    {
      title: "AI Code Reviewer & Model Evaluator",
      meta: ["Outlier AI (Scale AI)", "Remote contract"],
      date: "April 2025 - September 2026",
      bullets: [
        "Reviewed Java, Python and JavaScript solutions for bugs, incorrect logic and unmet requirements.",
        "Assessed code and model responses against technical rubrics; wrote clear feedback in English explaining errors and corrections.",
        "Helped refine prompts and evaluation criteria used in code-review workflows.",
      ],
    },
  ] as ResumeEntry[],
  projects: [
    {
      title: "CT | Consent-Based Web Application",
      meta: [],
      link: { label: "GitHub", href: "https://github.com/Jose15z/CT" },
      stack: "Java 21, Spring Boot, Spring Security, PostgreSQL, Flyway, React, TypeScript, Docker",
      bullets: [
        "Built REST endpoints with JWT authentication and consent-based permissions for access to private user data.",
        "Used Flyway for database changes and Testcontainers for PostgreSQL integration tests, including IDOR and privacy cases.",
      ],
    },
    {
      title: "BikeGo | Electric Bike Rental Platform (team of 2)",
      meta: [],
      link: { label: "GitHub", href: "https://github.com/Jose15z/bikego-prototipo" },
      stack: "Java 17, Spring Boot, H2, React, TypeScript, JUnit, browser tests",
      bullets: [
        "Co-developed QR rentals, bike availability maps, ride completion, billing and fleet maintenance; payment and IoT services use replaceable simulated adapters.",
        "Used pessimistic database locking to prevent double rentals. The repository documents 50 passing JUnit tests and 25 browser scenarios.",
      ],
    },
    {
      title: "Macro Garden | Nutrition Tracker with AI Food Recognition",
      meta: [],
      link: { label: "GitHub", href: "https://github.com/Jose15z/macromate" },
      stack: "Python, FastAPI, React, PostgreSQL, Gemini API, OpenFoodFacts, Vercel, Render",
      bullets: [
        "Built and deployed a food tracker with barcode search, photo-based meal recognition and daily calorie and macro tracking.",
        "Implemented password hashing, revocable authentication tokens and persistent PostgreSQL storage on Neon.",
      ],
    },
  ] as ResumeEntry[],
  education: [
    { strong: "B.Sc. in Systems and Computing Engineering", rest: ["Universidad del Quindío", "Expected December 2028"] },
  ],
  languages: ["English: C1, advanced proficiency", "Spanish: Native"],
};
