import type { L } from "@/lib/i18n";

export type FilterKey = "fullstack" | "backend" | "ai" | "data" | "game";
export type VisualKind = "macro-garden" | "couplestracker" | "bikego" | "rescue" | "drift" | "techpark" | "sga" | "penguins";

export type ProjectImage = {
  src: string;
  alt: L;
  width: number;
  height: number;
  device: "desktop" | "mobile";
};

export type ArchitectureLayer = { title: L; items: string[] };
export type Detail = { title: L; body: L };
export type Fact = { value: string; label: L };

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: L;
  filters: FilterKey[];
  featured: boolean;
  year: string;
  context: L;
  role: L;
  tagline: L;
  summary: L;
  stack: string[];
  live?: string;
  /** Button text for the live link when "Live demo" doesn't fit (e.g. a game on Roblox). */
  liveLabel?: L;
  repo?: string;
  extraLinks?: { label: L; href: string }[];
  accent: string;
  visual: VisualKind;
  cover?: ProjectImage;
  gallery: ProjectImage[];
  /** Optional grid of named minigame captures shown under the gallery. */
  minigames?: { name: string; image: ProjectImage }[];
  overview: L;
  objective: L;
  approach: L[];
  architecture: ArchitectureLayer[];
  implementation: Detail[];
  decisions: Detail[];
  facts: Fact[];
};

const D = { width: 2000, height: 1250, device: "desktop" as const };
const M = { width: 900, height: 1948, device: "mobile" as const };
// Roblox captures keep the game viewport's own proportions.
const RBX = { width: 1568, height: 768, device: "desktop" as const };
const RBX_AERIAL = { width: 1920, height: 949, device: "desktop" as const };
// Minigame captures cropped to the game itself: full scenes or the framed board.
const MG_SCENE = { width: 1560, height: 700, device: "desktop" as const };
const MG_BOARD = { width: 930, height: 705, device: "desktop" as const };
const MG_WIDE = { width: 965, height: 710, device: "desktop" as const };
const mg = (file: string, name: string, en: string, es: string, size: Omit<ProjectImage, "src" | "alt">) => ({
  name,
  image: { src: `/images/projects/penguins-islands/minigames/${file}.webp`, alt: { en: `${name}: ${en}`, es: `${name}: ${es}` }, ...size },
});

export const projects: Project[] = [
  {
    slug: "macro-garden",
    number: "01",
    name: "Macro Garden",
    category: { en: "Full-stack · AI · Nutrition", es: "Full-stack · IA · Nutrición" },
    filters: ["fullstack", "backend", "ai"],
    featured: true,
    year: "2026",
    context: { en: "Independent product, deployed", es: "Producto independiente, desplegado" },
    role: { en: "Design, backend, frontend and deployment", es: "Diseño, backend, frontend y despliegue" },
    tagline: {
      en: "A nutrition tracker that logs meals from a barcode, a search or a photo.",
      es: "Un registro de nutrición que anota comidas desde un código de barras, una búsqueda o una foto.",
    },
    summary: {
      en: "Scan a barcode, search a product or photograph a plate: Macro Garden turns it into calories and macros and tracks them against personal goals, next to an optional camp of original creatures. FastAPI backend, React SPA, PostgreSQL on Neon and AI photo recognition with Gemini.",
      es: "Escanea un código de barras, busca un producto o fotografía un plato: Macro Garden lo convierte en calorías y macros y los compara con tus metas, junto a un campamento opcional de criaturas originales. Backend en FastAPI, SPA en React, PostgreSQL en Neon y reconocimiento de fotos con Gemini.",
    },
    stack: ["React 19", "Vite", "Python", "FastAPI", "PostgreSQL", "Neon", "Gemini API", "OpenFoodFacts", "Vercel", "Render"],
    live: "https://mcrmt.vercel.app",
    repo: "https://github.com/Jose15z/macromate",
    accent: "#3DDC97",
    visual: "macro-garden",
    cover: {
      src: "/images/projects/macro-garden/camp.webp",
      alt: {
        en: "Macro Garden's camp: original creatures around a picnic mat, with today's calories and macros, quests and the food log alongside",
        es: "El campamento de Macro Garden: criaturas originales alrededor de un mantel, con las calorías y macros del día, las misiones y el registro de comida al lado",
      },
      ...D,
    },
    gallery: [
      { src: "/images/projects/macro-garden/camp.webp", alt: { en: "Camp: the player's creatures around the picnic mat, with today's food, quests and the bag alongside", es: "Campamento: las criaturas alrededor del mantel, con la comida del día, las misiones y la mochila al lado" }, ...D },
      { src: "/images/projects/macro-garden/today.webp", alt: { en: "Today view with the calorie ring, macro targets, water and quick-log actions", es: "Vista de hoy con el anillo de calorías, metas de macros, agua y accesos rápidos" }, ...D },
      { src: "/images/projects/macro-garden/food-diary.webp", alt: { en: "Food diary grouped by meal with per-food macros and a day-total panel", es: "Diario agrupado por comida con macros por alimento y un panel con el total del día" }, ...D },
      { src: "/images/projects/macro-garden/reports.webp", alt: { en: "Progress view with averages, logging streak, calories per day and a day-by-day table with CSV and JSON export", es: "Vista de progreso con promedios, racha, calorías por día y una tabla diaria con exportación a CSV y JSON" }, ...D },
      { src: "/images/projects/macro-garden/nutrients.webp", alt: { en: "Nutrition view: where calories come from, targets, a per-meal breakdown and protein over the last 7 days", es: "Vista de nutrición: de dónde vienen las calorías, metas, desglose por comida y proteína de los últimos 7 días" }, ...D },
      { src: "/images/projects/macro-garden/matepedia.webp", alt: { en: "Matepedia: the creature collection, with friendship hearts and silhouettes for those not met yet", es: "Matepedia: la colección de criaturas, con corazones de amistad y siluetas de las que faltan por conocer" }, ...D },
      { src: "/images/projects/macro-garden/kitchen.webp", alt: { en: "Camp kitchen with the week's craving and dishes to cook for the creatures", es: "Cocina del campamento con el antojo de la semana y platos para las criaturas" }, ...D },
      { src: "/images/projects/macro-garden/sign-in.webp", alt: { en: "Sign-in screen opening onto the camp", es: "Inicio de sesión con el campamento de fondo" }, ...D },
      { src: "/images/projects/macro-garden/mobile-camp.webp", alt: { en: "Mobile camp with today's food and the bottom navigation", es: "Campamento en móvil con la comida del día y la navegación inferior" }, ...M },
      { src: "/images/projects/macro-garden/mobile-food-diary.webp", alt: { en: "Mobile food diary", es: "Diario de comidas en móvil" }, ...M },
      { src: "/images/projects/macro-garden/mobile-matepedia.webp", alt: { en: "Mobile creature collection", es: "Colección de criaturas en móvil" }, ...M },
    ],
    overview: {
      en: "Macro Garden is a mobile-first nutrition tracker. Foods come from three sources — OpenFoodFacts barcode lookups, manual entries and AI photo recognition — and land in a daily diary organized by meal, with totals, a calorie ring and progress against personal targets. It also includes a progress view with streaks and weight trends, reusable recipes, CSV and JSON export, English/Spanish and installable PWA support. An optional camp of 22 creature forms, with cooking, quests and three minigames, sits beside the diary; its rewards never depend on how much you eat.",
      es: "Macro Garden es un registro de nutrición pensado primero para móvil. Los alimentos llegan de tres fuentes — códigos de barras vía OpenFoodFacts, entradas manuales y reconocimiento de fotos con IA — y se guardan en un diario por comida, con totales, anillo de calorías y progreso frente a metas personales. Incluye vista de progreso con rachas y peso, recetas reutilizables, exportación CSV y JSON, inglés/español y soporte PWA instalable. Junto al diario hay un campamento opcional con 22 formas de criaturas, cocina, misiones y tres minijuegos; sus recompensas nunca dependen de cuánto comes.",
    },
    objective: {
      en: "Make logging food fast enough that people actually keep doing it, without sacrificing accuracy: every AI estimate stays editable before it is saved, and nutrition is stored in one normalized place.",
      es: "Hacer que registrar comida sea lo bastante rápido como para mantener el hábito, sin sacrificar precisión: cada estimación de la IA es editable antes de guardarse y la nutrición se almacena en un único lugar normalizado.",
    },
    approach: [
      { en: "Designed a REST API in FastAPI with bearer-token auth, PBKDF2 password hashing and revocable opaque tokens.", es: "Diseñé una API REST en FastAPI con autenticación por token, contraseñas con PBKDF2 y tokens opacos revocables." },
      { en: "Normalized nutrition per 100 g; diary entries store only food, date, meal and grams, so macros are computed at read time.", es: "Normalicé la nutrición por 100 g; las entradas del diario guardan solo alimento, fecha, comida y gramos, y los macros se calculan al leer." },
      { en: "Made photo recognition a pluggable provider: Gemini, Claude, or a graceful “not configured” response.", es: "Convertí el reconocimiento de fotos en un proveedor intercambiable: Gemini, Claude o una respuesta clara de “no configurado”." },
      { en: "Shipped it: Vercel for the SPA, Render for the API and Neon PostgreSQL for persistence, auto-deployed from main.", es: "Lo puse en producción: Vercel para la SPA, Render para la API y PostgreSQL en Neon, con despliegue automático desde main." },
    ],
    architecture: [
      { title: { en: "Client", es: "Cliente" }, items: ["React 19 SPA", "react-router", "@zxing barcode", "PWA · EN/ES"] },
      { title: { en: "API", es: "API" }, items: ["FastAPI REST", "Bearer tokens", "Rate limiting", "Recognition provider"] },
      { title: { en: "Data", es: "Datos" }, items: ["PostgreSQL (Neon)", "SQLite locally", "Per-100 g foods"] },
      { title: { en: "External", es: "Externos" }, items: ["OpenFoodFacts", "Gemini API", "Resend email"] },
    ],
    implementation: [
      {
        title: { en: "Model cascade for AI recognition", es: "Cascada de modelos para el reconocimiento" },
        body: {
          en: "The Gemini provider discovers which models the configured key can use and falls through to the next-best model when one is overloaded, rate-limited or retired, so the feature keeps working on the free tier.",
          es: "El proveedor de Gemini descubre qué modelos puede usar la clave configurada y pasa al siguiente mejor modelo cuando uno está saturado, limitado o retirado, para que la función siga operando en el plan gratuito.",
        },
      },
      {
        title: { en: "Client-side image downscaling", es: "Reducción de imágenes en el cliente" },
        body: {
          en: "Meal photos are resized to at most 1600 px JPEG in the browser before upload — faster on mobile data and cheaper to analyze.",
          es: "Las fotos se reducen a un JPEG de máximo 1600 px en el navegador antes de subirlas: más rápido con datos móviles y más barato de analizar.",
        },
      },
      {
        title: { en: "One database URL, two engines", es: "Una URL de base de datos, dos motores" },
        body: {
          en: "With DATABASE_URL set the backend uses PostgreSQL; without it, a local SQLite file. Zero-setup local development, persistent production data.",
          es: "Con DATABASE_URL el backend usa PostgreSQL; sin ella, un archivo SQLite local. Desarrollo local sin configuración y datos persistentes en producción.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "Compute macros at read time", es: "Calcular macros al leer" },
        body: {
          en: "Storing totals on every diary row would duplicate data and drift when a food is corrected. Keeping one normalized record per food means an edit fixes every past entry.",
          es: "Guardar totales en cada entrada duplicaría datos y quedaría desactualizado al corregir un alimento. Un único registro normalizado por alimento hace que una corrección arregle todas las entradas pasadas.",
        },
      },
      {
        title: { en: "AI as an assistant, not an authority", es: "La IA como asistente, no como autoridad" },
        body: {
          en: "Recognition results are a draft: the user reviews foods and portions before anything is saved, and the app degrades gracefully when no AI key is configured.",
          es: "El resultado del reconocimiento es un borrador: el usuario revisa alimentos y porciones antes de guardar, y la app sigue funcionando si no hay clave de IA.",
        },
      },
    ],
    facts: [
      { value: "3", label: { en: "ways to log: barcode, search, photo", es: "formas de registrar: código, búsqueda, foto" } },
      { value: "2.9M+", label: { en: "products reachable via OpenFoodFacts", es: "productos disponibles vía OpenFoodFacts" } },
      { value: "EN/ES", label: { en: "bilingual, installable PWA", es: "PWA bilingüe e instalable" } },
    ],
  },
  {
    slug: "couplestracker",
    number: "02",
    name: "Couples Tracker",
    category: { en: "Full-stack · Backend · Security", es: "Full-stack · Backend · Seguridad" },
    filters: ["fullstack", "backend"],
    featured: true,
    year: "2026",
    context: { en: "Independent product, deployed", es: "Producto independiente, desplegado" },
    role: { en: "Architecture, backend, frontend and deployment", es: "Arquitectura, backend, frontend y despliegue" },
    tagline: {
      en: "A consent-first relationship app where privacy is enforced by the API, not the UI.",
      es: "Una app de pareja basada en consentimiento, donde la privacidad la impone la API y no la interfaz.",
    },
    summary: {
      en: "Track a partner's cycle with their consent, relationship milestones and daily check-ins, with context-aware suggestions. Spring Boot 3.5 with JWT, scope-based consent grants, Flyway migrations and Testcontainers integration tests covering IDOR and privacy rules.",
      es: "Seguimiento del ciclo de la pareja con su consentimiento, hitos de la relación y check-ins diarios, con sugerencias según el contexto. Spring Boot 3.5 con JWT, permisos de consentimiento por scope, migraciones Flyway y pruebas de integración con Testcontainers que cubren IDOR y reglas de privacidad.",
    },
    stack: ["Java 21", "Spring Boot 3.5", "Spring Security", "JWT", "PostgreSQL 16", "Flyway", "Testcontainers", "React 19", "TypeScript", "TanStack Query", "Tailwind CSS 4", "Docker"],
    live: "https://couplestracker.vercel.app",
    repo: "https://github.com/Jose15z/CouplesTracker",
    accent: "#E8917A",
    visual: "couplestracker",
    cover: {
      src: "/images/projects/couplestracker/home.webp",
      alt: {
        en: "Couples Tracker home inside its device-style frame, with the relationship card, the check-in streak and upcoming dates",
        es: "Inicio de Couples Tracker dentro de su marco de dispositivo, con la tarjeta de la relación, la racha de check-ins y las próximas fechas",
      },
      ...D,
    },
    gallery: [
      { src: "/images/projects/couplestracker/home.webp", alt: { en: "Home on the device-style interface, with the relationship card and a list of upcoming dates", es: "Inicio en la interfaz con forma de dispositivo, con la tarjeta de la relación y las próximas fechas" }, ...D },
      { src: "/images/projects/couplestracker/dex-entry.webp", alt: { en: "A partner's numbered dex entry with relationship type, linked account and tabs for cycle, gifts and observations", es: "Ficha numerada de la pareja con tipo de relación, cuenta vinculada y pestañas de ciclo, regalos y observaciones" }, ...D },
      { src: "/images/projects/couplestracker/question.webp", alt: { en: "Question of the day: the partner has answered, and the answer stays locked until you reply", es: "Pregunta del día: tu pareja ya respondió y su respuesta sigue bloqueada hasta que contestes" }, ...D },
      { src: "/images/projects/couplestracker/seals.webp", alt: { en: "Seal album with the check-in streak and seals earned from logged activity", es: "Álbum de sellos con la racha de check-ins y los sellos ganados con lo registrado" }, ...D },
      { src: "/images/projects/couplestracker/mood-check-in.webp", alt: { en: "Daily check-in with mood, energy and stress, plus how you think your partner feels", es: "Check-in diario con ánimo, energía y estrés, y cómo percibes a tu pareja" }, ...D },
      { src: "/images/projects/couplestracker/trends.webp", alt: { en: "Trends comparing both partners' mood over eight weeks", es: "Tendencias que comparan el ánimo de ambos durante ocho semanas" }, ...D },
      { src: "/images/projects/couplestracker/agenda.webp", alt: { en: "Agenda calendar with planned dates and estimated ovulation", es: "Agenda con citas planeadas y ovulación estimada" }, ...D },
      { src: "/images/projects/couplestracker/dex-landing.webp", alt: { en: "Landing page: the dex of your relationship", es: "Página pública: la dex de tu relación" }, ...D },
      { src: "/images/projects/couplestracker/mobile-home.webp", alt: { en: "Mobile home with the relationship card and today's question", es: "Inicio en móvil con la tarjeta de la relación y la pregunta del día" }, ...M },
      { src: "/images/projects/couplestracker/mobile-profile.webp", alt: { en: "Mobile relationship profile: a five-axis radar built from recent check-ins", es: "Perfil de la relación en móvil: radar de cinco ejes a partir de los check-ins recientes" }, ...M },
      { src: "/images/projects/couplestracker/mobile-question.webp", alt: { en: "Mobile question of the day", es: "Pregunta del día en móvil" }, ...M },
    ],
    overview: {
      en: "Couples Tracker helps people keep track of what matters in a relationship: estimated cycle phases, anniversaries, a shared agenda and how both partners are feeling. The interface works like a pocket dex: each person is a numbered entry, with a question of the day, check-in streaks, a seal album and a yearly recap. Because it handles sensitive data about another person, the whole design starts from consent: manually registering someone requires confirming their consent, and linked accounts share each kind of data only through an explicit, revocable grant.",
      es: "Couples Tracker ayuda a llevar lo importante de una relación: fases estimadas del ciclo, aniversarios, una agenda compartida y cómo se sienten ambos. La interfaz funciona como una dex de bolsillo: cada persona es una ficha numerada, con pregunta del día, rachas de check-ins, álbum de sellos y resumen anual. Como maneja datos sensibles de otra persona, todo el diseño parte del consentimiento: registrar a alguien manualmente exige confirmarlo y las cuentas vinculadas comparten cada tipo de dato solo mediante un permiso explícito y revocable.",
    },
    objective: {
      en: "Build a genuinely useful product around sensitive data where privacy guarantees hold even if someone bypasses the interface and talks to the API directly.",
      es: "Construir un producto realmente útil alrededor de datos sensibles, donde las garantías de privacidad se mantengan aunque alguien evite la interfaz y hable directamente con la API.",
    },
    approach: [
      { en: "Layered Spring Boot backend: pure domain services, application services with authorization, JPA repositories and REST controllers.", es: "Backend Spring Boot por capas: servicios de dominio puros, servicios de aplicación con autorización, repositorios JPA y controladores REST." },
      { en: "Every query is filtered by the authenticated user; a foreign resource answers 404, not 403, so IDs can't be probed.", es: "Cada consulta se filtra por el usuario autenticado; un recurso ajeno responde 404 y no 403, para no confirmar que el ID existe." },
      { en: "Consent modeled as per-scope grants (cycle, check-ins) that the owner can revoke at any time.", es: "Consentimiento modelado como permisos por scope (ciclo, check-ins) que el dueño puede revocar en cualquier momento." },
      { en: "Integration tests on a real PostgreSQL via Testcontainers, including IDOR, consent and opt-in rules.", es: "Pruebas de integración sobre PostgreSQL real con Testcontainers, incluyendo IDOR, consentimiento y reglas de opt-in." },
    ],
    architecture: [
      { title: { en: "Client", es: "Cliente" }, items: ["React 19 + TS", "TanStack Query", "i18next EN/ES", "PWA · Web Push"] },
      { title: { en: "API", es: "API" }, items: ["Spring Boot 3.5", "Spring Security + JWT", "Scope-based grants", "Rule-based advice engine"] },
      { title: { en: "Domain", es: "Dominio" }, items: ["Cycle prediction", "Relationship rules", "XP & reminders"] },
      { title: { en: "Data", es: "Datos" }, items: ["PostgreSQL 16", "Flyway (11 migrations)", "Testcontainers"] },
    ],
    implementation: [
      {
        title: { en: "Token design", es: "Diseño de tokens" },
        body: {
          en: "Short-lived HS256 access tokens (15 min) plus opaque refresh tokens stored SHA-256-hashed, rotated on every refresh and revocable — so sessions can be invalidated server-side, including “log out other devices”.",
          es: "Access tokens HS256 de corta duración (15 min) y refresh tokens opacos guardados con hash SHA-256, rotados en cada uso y revocables, para invalidar sesiones desde el servidor, incluido “cerrar sesión en otros dispositivos”.",
        },
      },
      {
        title: { en: "Abuse and recovery paths", es: "Abuso y recuperación" },
        body: {
          en: "A sliding-window limiter returns 429 after 10 failed logins in 15 minutes. Password reset answers 204 whether or not the email exists, with single-use hashed tokens.",
          es: "Un limitador de ventana deslizante responde 429 tras 10 intentos fallidos en 15 minutos. La recuperación de contraseña responde 204 exista o no el correo, con tokens hasheados de un solo uso.",
        },
      },
      {
        title: { en: "Deterministic advice engine", es: "Motor de consejos determinista" },
        body: {
          en: "Daily suggestions come from rules over recorded signals only — relationship stage, upcoming dates, estimated phase and shared check-ins — returned as i18n keys tagged by source.",
          es: "Las sugerencias diarias salen de reglas sobre señales registradas — etapa de la relación, fechas próximas, fase estimada y check-ins compartidos — y se devuelven como claves i18n etiquetadas por origen.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "404 instead of 403", es: "404 en lugar de 403" },
        body: {
          en: "Answering “forbidden” would confirm that a resource exists. Returning “not found” for anything the user doesn't own closes that enumeration channel.",
          es: "Responder “prohibido” confirmaría que el recurso existe. Responder “no encontrado” para todo lo ajeno cierra ese canal de enumeración.",
        },
      },
      {
        title: { en: "Hiding a button is never the barrier", es: "Ocultar un botón nunca es la barrera" },
        body: {
          en: "Authorization lives in the backend. Free-text check-in notes are never shared, and observations are worded as the observer's perception, never as facts about the other person.",
          es: "La autorización vive en el backend. Las notas libres de los check-ins nunca se comparten y las observaciones se redactan como percepción de quien observa, nunca como hechos sobre la otra persona.",
        },
      },
    ],
    facts: [
      { value: "11", label: { en: "versioned Flyway migrations", es: "migraciones Flyway versionadas" } },
      { value: "2", label: { en: "consent scopes: cycle & check-ins", es: "scopes de consentimiento: ciclo y check-ins" } },
      { value: "15 min", label: { en: "access-token lifetime", es: "vida del access token" } },
    ],
  },
  {
    slug: "bikego",
    number: "03",
    name: "BikeGO",
    category: { en: "Software Engineering · System Design", es: "Ingeniería de software · Diseño de sistemas" },
    filters: ["fullstack", "backend"],
    featured: true,
    year: "2026",
    context: { en: "Software Engineering II, Universidad del Quindío · team of 2", es: "Ingeniería de Software II, Universidad del Quindío · equipo de 2" },
    role: { en: "Co-developer: requirements, backend and frontend", es: "Co-desarrollador: requisitos, backend y frontend" },
    tagline: {
      en: "An electric-bike rental platform traced from 42 requirements to code and tests.",
      es: "Una plataforma de alquiler de bicicletas eléctricas trazada desde 42 requisitos hasta código y pruebas.",
    },
    summary: {
      en: "QR rentals, nearby-bike maps over real OpenStreetMap data, ride completion inside allowed zones, billing with debts and receipts, incident reports and fleet maintenance. Java 17 + Spring Boot with simulated payment and IoT adapters behind interfaces.",
      es: "Alquiler por QR, mapa de bicicletas cercanas sobre OpenStreetMap, cierre de viaje en zonas habilitadas, cobro con deudas y recibos, incidentes y mantenimiento de flota. Java 17 + Spring Boot con adaptadores de pago e IoT simulados detrás de interfaces.",
    },
    stack: ["Java 17", "Spring Boot 3.3", "Spring Data JPA", "H2", "React 18", "TypeScript", "Vite", "Leaflet", "JUnit", "Playwright"],
    live: "https://bikego-armenia.vercel.app",
    repo: "https://github.com/Jose15z/bikego-prototipo",
    accent: "#4FB286",
    visual: "bikego",
    cover: {
      src: "/images/projects/bikego/map.webp",
      alt: {
        en: "BikeGO explore screen: map of Armenia with nearby bikes and a list of the closest ones with battery levels",
        es: "Pantalla Explorar de BikeGO: mapa de Armenia con bicicletas cercanas y una lista de las más próximas con su batería",
      },
      ...D,
    },
    gallery: [
      { src: "/images/projects/bikego/map.webp", alt: { en: "Explore: nearby bikes on an OpenStreetMap map of Armenia, with distance and battery for each", es: "Explorar: bicicletas cercanas sobre un mapa de OpenStreetMap de Armenia, con distancia y batería de cada una" }, ...D },
      { src: "/images/projects/bikego/detail.webp", alt: { en: "Bike BG-001 selected on the map, with battery, range, distance and station before renting", es: "Bicicleta BG-001 seleccionada en el mapa, con batería, autonomía, distancia y estación antes de alquilar" }, ...D },
      { src: "/images/projects/bikego/fleet.webp", alt: { en: "Fleet center for operators: 520 bikes, fleet map, battery distribution and fleet composition", es: "Centro de flota para operadores: 520 bicicletas, mapa de la flota, distribución de batería y composición de la flota" }, ...D },
      { src: "/images/projects/bikego/ride.webp", alt: { en: "Ride in progress on BG-001: timer, running cost and the three-step finish flow", es: "Viaje en curso en BG-001: cronómetro, costo acumulado y el cierre en tres pasos" }, ...D },
      { src: "/images/projects/bikego/receipt.webp", alt: { en: "Digital receipt: unlock fee, minutes, surcharge and total", es: "Recibo digital: tarifa de desbloqueo, minutos, recargo y total" }, ...D },
      { src: "/images/projects/bikego/login.webp", alt: { en: "Sign-in screen with a photo of downtown Armenia", es: "Inicio de sesión con una foto del centro de Armenia" }, ...D },
      { src: "/images/projects/bikego/mobile-map.webp", alt: { en: "Mobile explore: map with a bottom sheet of nearby bikes", es: "Explorar en móvil: mapa con una hoja inferior de bicicletas cercanas" }, ...M },
      { src: "/images/projects/bikego/mobile-detail.webp", alt: { en: "Mobile bike detail ready to rent", es: "Detalle de la bicicleta en móvil, listo para alquilar" }, ...M },
      { src: "/images/projects/bikego/mobile-account.webp", alt: { en: "Mobile account and payment method", es: "Cuenta y método de pago en móvil" }, ...M },
    ],
    overview: {
      en: "BikeGO started as a requirements-engineering exercise and grew into a working product: eight functionalities covering discovery, QR unlock, registration with verification, payment validation, ride completion, billing, incident reporting and fleet maintenance. A traceability matrix links each of the 42 software requirements to the code that implements it and the test that proves it.",
      es: "BikeGO empezó como un ejercicio de ingeniería de requisitos y se convirtió en un producto funcional: ocho funcionalidades que cubren búsqueda, desbloqueo por QR, registro con verificación, validación de pago, cierre de viaje, cobro, reporte de incidentes y mantenimiento de flota. Una matriz de trazabilidad une cada uno de los 42 requisitos de software con el código que lo implementa y la prueba que lo demuestra.",
    },
    objective: {
      en: "Turn a formal requirements plan into software whose behavior can be verified rule by rule — including the unhappy paths: rejected cards, locks that don't respond, debts and concurrent rentals.",
      es: "Convertir un plan formal de requisitos en software verificable regla por regla, incluidos los caminos difíciles: tarjetas rechazadas, candados que no responden, deudas y alquileres concurrentes.",
    },
    approach: [
      { en: "Mapped every requirement (SWR) to a class, an endpoint and an automated test.", es: "Asocié cada requisito (SWR) a una clase, un endpoint y una prueba automatizada." },
      { en: "Put payment gateway, IoT lock and notifications behind interfaces with local simulated adapters.", es: "Puse la pasarela de pago, el candado IoT y las notificaciones detrás de interfaces con adaptadores simulados." },
      { en: "Business errors return {code, message, suggestedAction}, so the UI can recover without leaving the flow.", es: "Los errores de negocio devuelven {código, mensaje, acciónSugerida} para que la interfaz se recupere sin salir del flujo." },
      { en: "Roles (customer, operator, technician) checked on the server; identity always comes from the session.", es: "Roles (cliente, operador, técnico) validados en el servidor; la identidad siempre sale de la sesión." },
    ],
    architecture: [
      { title: { en: "Client", es: "Cliente" }, items: ["React 18 + TS", "Leaflet + OSM", "QR camera / image / ID", "Responsive"] },
      { title: { en: "API", es: "API" }, items: ["Spring Boot 3.3", "Session tokens (24 h)", "Role checks", "Idempotent payments"] },
      { title: { en: "Adapters", es: "Adaptadores" }, items: ["Payment gateway", "IoT lock", "Verification sender"] },
      { title: { en: "Data", es: "Datos" }, items: ["H2 (persistent file)", "52 stations", "520 bikes"] },
    ],
    implementation: [
      {
        title: { en: "No double rentals", es: "Sin alquileres dobles" },
        body: {
          en: "Starting a rental takes a pessimistic database lock on the bike row, so two people scanning the same bike at once can't both unlock it. A dedicated concurrency test covers it.",
          es: "Iniciar un alquiler toma un bloqueo pesimista sobre la fila de la bicicleta, así dos personas que escanean la misma bici al tiempo no pueden desbloquearla ambas. Una prueba de concurrencia lo cubre.",
        },
      },
      {
        title: { en: "Ending a ride where it's allowed", es: "Terminar el viaje donde está permitido" },
        body: {
          en: "Completion validates browser GPS against station polygons with a 30 m tolerance; outside a zone, the finish button stays disabled and the app says why.",
          es: "El cierre valida el GPS del navegador contra polígonos de las estaciones con tolerancia de 30 m; fuera de zona, el botón de finalizar queda deshabilitado y la app explica por qué.",
        },
      },
      {
        title: { en: "Billing that holds up", es: "Cobros consistentes" },
        body: {
          en: "Cost = base + started minutes × rate, with a surcharge beyond four hours. Amounts are frozen at close, charges are idempotent, and a rejected payment records the debt once.",
          es: "Costo = base + minutos iniciados × tarifa, con recargo después de cuatro horas. Los importes se congelan al cerrar, los cobros son idempotentes y un rechazo registra la deuda una sola vez.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "Resolving conflicting requirements", es: "Resolver requisitos en conflicto" },
        body: {
          en: "One requirement asked to update the payment method without leaving the flow; another imposed a temporary block after a rejection. We lifted the block once the gateway authorizes the new card, and recorded the decision for client validation.",
          es: "Un requisito pedía actualizar el método de pago sin salir del flujo; otro imponía un bloqueo temporal tras un rechazo. Decidimos levantar el bloqueo cuando la pasarela autoriza la nueva tarjeta y dejamos la decisión registrada para validarla con el cliente.",
        },
      },
      {
        title: { en: "Simulate the edges, keep the seams", es: "Simular los bordes, conservar las costuras" },
        body: {
          en: "There's no real gateway or lock in a university project, so each external system is a port with a simulated adapter. Swapping in a real provider doesn't touch business logic.",
          es: "En un proyecto universitario no hay pasarela ni candado reales, así que cada sistema externo es un puerto con un adaptador simulado. Conectar un proveedor real no toca la lógica de negocio.",
        },
      },
    ],
    facts: [
      { value: "42", label: { en: "requirements traced to code and tests", es: "requisitos trazados a código y pruebas" } },
      { value: "25", label: { en: "browser E2E scenarios, all passing", es: "escenarios E2E en navegador, todos aprobados" } },
      { value: "520", label: { en: "bikes across 52 stations in Armenia", es: "bicicletas en 52 estaciones de Armenia" } },
    ],
  },
  {
    slug: "al-rescate",
    number: "04",
    name: "Al Rescate",
    category: { en: "Game Development · Unity · C#", es: "Videojuegos · Unity · C#" },
    filters: ["game"],
    featured: true,
    year: "2024",
    context: { en: "First-semester project, Universidad del Quindío", es: "Proyecto de primer semestre, Universidad del Quindío" },
    role: { en: "Gameplay programming and level logic", es: "Programación de gameplay y lógica de niveles" },
    tagline: {
      en: "Una Aventura Canina — a 2D platformer about a rescue mission, built in Unity.",
      es: "Una Aventura Canina — un plataformas 2D sobre una misión de rescate, hecho en Unity.",
    },
    summary: {
      en: "A first-semester game: a 2D platformer with physics-based movement, patrolling enemies, collectible cards, respawns and level transitions, written in C# for Unity and exported for Windows and Android.",
      es: "Un juego de primer semestre: un plataformas 2D con movimiento basado en físicas, enemigos que patrullan, cartas coleccionables, reaparición y transición entre niveles, escrito en C# para Unity y exportado a Windows y Android.",
    },
    stack: ["Unity", "C#", "Rigidbody2D", "Animator", "TextMesh Pro", "SceneManager"],
    repo: "https://github.com/Jose15z/AlRescate-UnaAventuraCanina",
    extraLinks: [
      { label: { en: "Windows build (Mediafire)", es: "Versión Windows (Mediafire)" }, href: "https://www.mediafire.com/file/slcgr3je5ubnlbx/Una_Al_recate_Una_aventura_Canina.zip/file" },
      { label: { en: "Android build (Mediafire)", es: "Versión Android (Mediafire)" }, href: "https://www.mediafire.com/file/nbrju6eoaof7qrd/AlRescate_UnaAventuraCanina.apk/file" },
    ],
    accent: "#F5B83D",
    visual: "rescue",
    gallery: [],
    overview: {
      en: "Al Rescate was the project where programming became something I could play. The repository contains the C# gameplay scripts; the full Unity project with scenes and art was exported as Windows and Android builds. Each system is small, but together they form a complete loop: move, jump, avoid enemies, collect, finish the level, load the next.",
      es: "Al Rescate fue el proyecto en el que programar se convirtió en algo que podía jugar. El repositorio contiene los scripts de gameplay en C#; el proyecto completo de Unity, con escenas y arte, se exportó para Windows y Android. Cada sistema es pequeño, pero juntos forman un ciclo completo: moverse, saltar, esquivar enemigos, recolectar, terminar el nivel y cargar el siguiente.",
    },
    objective: {
      en: "Learn how a game loop actually works by building every gameplay system myself — and make it feel good to control, not just technically correct.",
      es: "Aprender cómo funciona realmente un ciclo de juego construyendo cada sistema de gameplay yo mismo, y que se sintiera bien al jugar, no solo correcto técnicamente.",
    },
    approach: [
      { en: "Separated responsibilities into small MonoBehaviours: player movement, enemy patrol, camera, collectibles, finish point.", es: "Separé responsabilidades en MonoBehaviours pequeños: movimiento del jugador, patrulla enemiga, cámara, coleccionables y meta." },
      { en: "Used physics callbacks (OnTriggerEnter2D) and tags to keep interactions decoupled.", es: "Usé callbacks de físicas (OnTriggerEnter2D) y etiquetas para mantener las interacciones desacopladas." },
      { en: "Smoothed everything the player feels: velocity, camera follow, sprite flipping.", es: "Suavicé todo lo que el jugador siente: velocidad, seguimiento de cámara y giro del sprite." },
    ],
    architecture: [
      { title: { en: "Input", es: "Entrada" }, items: ["Horizontal axis", "Jump button"] },
      { title: { en: "Gameplay", es: "Gameplay" }, items: ["MovimientoJose", "MovimientoEnemigo", "ControladorCarta", "GameController"] },
      { title: { en: "Presentation", es: "Presentación" }, items: ["CameraController", "Animator states", "TMP counter"] },
      { title: { en: "Flow", es: "Flujo" }, items: ["MainMenu", "FinishPoint", "SceneController"] },
    ],
    implementation: [
      {
        title: { en: "Movement that feels responsive", es: "Movimiento que responde bien" },
        body: {
          en: "Input is read in Update and applied in FixedUpdate through Vector3.SmoothDamp on the Rigidbody2D velocity. A ground check with Physics2D.OverlapBox gates the jump and drives the Animator.",
          es: "La entrada se lee en Update y se aplica en FixedUpdate con Vector3.SmoothDamp sobre la velocidad del Rigidbody2D. Una verificación de suelo con Physics2D.OverlapBox habilita el salto y alimenta el Animator.",
        },
      },
      {
        title: { en: "Waypoint patrols", es: "Patrullas por waypoints" },
        body: {
          en: "Enemies read their waypoints from child transforms, move with MoveTowards and reverse direction — flipping their sprite — at either end of the path.",
          es: "Los enemigos leen sus waypoints de transforms hijos, se mueven con MoveTowards e invierten la dirección — girando el sprite — en cada extremo del recorrido.",
        },
      },
      {
        title: { en: "Respawn and progression", es: "Reaparición y progreso" },
        body: {
          en: "Touching an obstacle disables physics, hides the player and restores the start position in a coroutine; reaching the finish trigger loads the next scene by build index.",
          es: "Tocar un obstáculo desactiva las físicas, oculta al jugador y restaura la posición inicial en una corrutina; llegar a la meta carga la siguiente escena por índice.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "Clamp the camera to the level", es: "Limitar la cámara al nivel" },
        body: {
          en: "A follow camera that leaves the level shows empty space. The camera smooth-damps toward the player but clamps X and Y to configurable bounds.",
          es: "Una cámara que se sale del nivel muestra espacio vacío. La cámara sigue al jugador con SmoothDamp pero limita X e Y a bordes configurables.",
        },
      },
      {
        title: { en: "Freeze the player while a card is shown", es: "Congelar al jugador al mostrar una carta" },
        body: {
          en: "Collecting a card briefly disables movement and zeroes velocity so the reveal reads clearly, then restores control.",
          es: "Al recoger una carta se desactiva brevemente el movimiento y se anula la velocidad para que la revelación se lea con claridad; luego se devuelve el control.",
        },
      },
    ],
    facts: [
      { value: "10", label: { en: "C# scripts in the repository", es: "scripts de C# en el repositorio" } },
      { value: "2", label: { en: "platforms: Windows & Android", es: "plataformas: Windows y Android" } },
      { value: "2D", label: { en: "platformer with multiple levels", es: "plataformas con varios niveles" } },
    ],
  },
  {
    slug: "drift-detector",
    number: "05",
    name: "Drift Detector",
    category: { en: "Python · Data · Developer Tools", es: "Python · Datos · Herramientas" },
    filters: ["data", "ai"],
    featured: true,
    year: "2026",
    context: { en: "Independent tool", es: "Herramienta independiente" },
    role: { en: "Design and implementation", es: "Diseño e implementación" },
    tagline: {
      en: "A CLI that catches silent quality drift in human-in-the-loop decision pipelines.",
      es: "Una CLI que detecta la degradación silenciosa en flujos de decisión con humanos en el ciclo.",
    },
    summary: {
      en: "Compares a recent 7-day window against a 21-day baseline across approval rate, manual-review load, average confidence and human-vs-automation disagreement, then writes a readable report and a JSON alert payload for downstream automation.",
      es: "Compara una ventana reciente de 7 días con una base de 21 días en tasa de aprobación, carga de revisión manual, confianza promedio y desacuerdo humano-automatización, y genera un reporte legible y un payload JSON de alertas para automatizaciones.",
    },
    stack: ["Python", "CSV", "JSON", "Markdown reports", "CLI"],
    repo: "https://github.com/Jose15z/drift-detector",
    accent: "#7AA2FF",
    visual: "drift",
    gallery: [],
    overview: {
      en: "Automated decisions can degrade quietly when a policy changes, data shifts or a model version updates — teams usually notice only after quality drops or the manual-review queue explodes. Drift Detector is a small, explainable monitor for exactly that: it reads decision logs and human labels, splits them into time windows and flags meaningful shifts.",
      es: "Las decisiones automatizadas pueden degradarse en silencio cuando cambia una política, se desplazan los datos o se actualiza la versión de un modelo; los equipos suelen notarlo cuando la calidad ya cayó o la cola de revisión manual explotó. Drift Detector es un monitor pequeño y explicable para eso: lee logs de decisiones y etiquetas humanas, los divide en ventanas de tiempo y señala cambios significativos.",
    },
    objective: {
      en: "Give operators an early, human-readable signal — and give machines a payload they can route to Slack, email or webhooks — using heuristics anyone on the team can audit.",
      es: "Dar a los operadores una señal temprana y legible — y a las máquinas un payload que puedan enviar a Slack, correo o webhooks — con heurísticas que cualquiera del equipo pueda auditar.",
    },
    approach: [
      { en: "Load decision logs and human labels from CSV, tolerating real-world header variations.", es: "Cargar logs de decisiones y etiquetas humanas desde CSV, tolerando variaciones reales en los encabezados." },
      { en: "Split by date into a recent window (7 days) and a baseline (the 21 days before it).", es: "Dividir por fecha en una ventana reciente (7 días) y una base (los 21 días anteriores)." },
      { en: "Compute four metrics per window and apply explicit, threshold-based drift rules.", es: "Calcular cuatro métricas por ventana y aplicar reglas de drift explícitas basadas en umbrales." },
      { en: "Emit report.md for people and alerts.json for automation.", es: "Generar report.md para personas y alerts.json para automatizaciones." },
    ],
    architecture: [
      { title: { en: "Input", es: "Entrada" }, items: ["decisions.csv", "labels.csv"] },
      { title: { en: "Windowing", es: "Ventanas" }, items: ["Recent: 7 days", "Baseline: 21 days"] },
      { title: { en: "Metrics", es: "Métricas" }, items: ["Approval rate", "Manual-review rate", "Avg confidence", "Disagreement"] },
      { title: { en: "Output", es: "Salida" }, items: ["report.md", "alerts.json"] },
    ],
    implementation: [
      {
        title: { en: "Explainable rules over black boxes", es: "Reglas explicables, no cajas negras" },
        body: {
          en: "Approval rate moving ≥ 0.15 is HIGH; confidence dropping ≥ 0.10 or manual routing rising ≥ 0.20 is MEDIUM; disagreement rising ≥ 0.10 is HIGH. Each alert carries a sentence explaining the change.",
          es: "Un cambio ≥ 0,15 en la tasa de aprobación es HIGH; una caída ≥ 0,10 de confianza o un aumento ≥ 0,20 del enrutamiento manual es MEDIUM; un aumento ≥ 0,10 del desacuerdo es HIGH. Cada alerta incluye una frase que explica el cambio.",
        },
      },
      {
        title: { en: "Pure metric functions", es: "Funciones de métricas puras" },
        body: {
          en: "Rates and averages are small typed functions over rows, so they're trivial to test and reuse. Disagreement is only computed over rows that have a human label.",
          es: "Las tasas y promedios son funciones pequeñas y tipadas sobre filas, fáciles de probar y reutilizar. El desacuerdo solo se calcula sobre filas con etiqueta humana.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "Two outputs, two audiences", es: "Dos salidas, dos audiencias" },
        body: {
          en: "Operators need a weekly summary they can read in seconds; pipelines need structured data. Producing both from the same run keeps them consistent.",
          es: "Los operadores necesitan un resumen semanal que se lea en segundos; los pipelines necesitan datos estructurados. Generar ambos en la misma ejecución los mantiene consistentes.",
        },
      },
    ],
    facts: [
      { value: "7 / 21", label: { en: "day recent vs. baseline windows", es: "días: ventana reciente vs. base" } },
      { value: "4", label: { en: "monitored metrics", es: "métricas monitoreadas" } },
      { value: "2", label: { en: "outputs: Markdown + JSON", es: "salidas: Markdown + JSON" } },
    ],
  },
  {
    slug: "tech-park",
    number: "06",
    name: "Tech Park UQ",
    category: { en: "Full-stack · Data Structures · Enterprise", es: "Full-stack · Estructuras de datos · Empresarial" },
    filters: ["fullstack", "backend"],
    featured: true,
    year: "2026",
    context: { en: "Data Structures final project, Universidad del Quindío · team of 2", es: "Proyecto final de Estructuras de Datos, Universidad del Quindío · equipo de 2" },
    role: { en: "Co-developer: backend, data structures and frontend", es: "Co-desarrollador: backend, estructuras de datos y frontend" },
    tagline: {
      en: "An amusement-park operations system built on hand-written data structures.",
      es: "Un sistema de operación de parques de diversiones construido sobre estructuras de datos propias.",
    },
    summary: {
      en: "Visitors, attractions, zones, staff, virtual queues, weather alerts, maintenance and reports for three roles. Spring Boot + PostgreSQL backend with custom graph, priority queue, linked list, set and BST implementations; React frontend with an interactive React Flow park map and Dijkstra routes.",
      es: "Visitantes, atracciones, zonas, empleados, filas virtuales, alertas climáticas, mantenimiento y reportes para tres roles. Backend en Spring Boot + PostgreSQL con grafo, cola de prioridad, lista enlazada, conjunto y árbol binario propios; frontend en React con un mapa interactivo en React Flow y rutas con Dijkstra.",
    },
    stack: ["Java 17", "Spring Boot", "Spring Data JPA", "PostgreSQL 16", "Docker", "React", "Vite", "React Flow", "Axios", "JUnit"],
    repo: "https://github.com/Jose15z/tech-park-uq",
    accent: "#5B8CFF",
    visual: "techpark",
    cover: {
      src: "/images/projects/tech-park/park-graph.webp",
      alt: {
        en: "Tech Park UQ interactive map: attractions as graph nodes connected by dashed paths and shortcuts",
        es: "Mapa interactivo de Tech Park UQ: atracciones como nodos de un grafo conectados por senderos y atajos",
      },
      ...D,
    },
    gallery: [
      { src: "/images/projects/tech-park/park-graph.webp", alt: { en: "Park map rendered as a graph with React Flow", es: "Mapa del parque renderizado como grafo con React Flow" }, ...D },
      { src: "/images/projects/tech-park/route.webp", alt: { en: "Optimal route computed with Dijkstra between two attractions", es: "Ruta óptima calculada con Dijkstra entre dos atracciones" }, ...D },
      { src: "/images/projects/tech-park/home.webp", alt: { en: "Landing page", es: "Página de inicio" }, ...D },
      { src: "/images/projects/tech-park/reports.webp", alt: { en: "Operational reports: revenue, wait times, most-visited attractions", es: "Reportes operativos: ingresos, tiempos de espera, atracciones más visitadas" }, ...D },
      { src: "/images/projects/tech-park/maintenance.webp", alt: { en: "Maintenance alerts for attractions near their visitor threshold", es: "Alertas de mantenimiento para atracciones cerca de su umbral de visitantes" }, ...D },
      { src: "/images/projects/tech-park/attractions.webp", alt: { en: "Attraction management table and form", es: "Tabla y formulario de gestión de atracciones" }, ...D },
      { src: "/images/projects/tech-park/structures.webp", alt: { en: "Overview of the data structures used by the system", es: "Resumen de las estructuras de datos del sistema" }, ...D },
    ],
    overview: {
      en: "Tech Park UQ simulates the operation of an amusement park for administrators, operators and visitors. Its distinguishing feature is that the core behaviors run on data structures we implemented ourselves rather than library collections — each one chosen because it maps to a real operational problem in the park.",
      es: "Tech Park UQ simula la operación de un parque de diversiones para administradores, operadores y visitantes. Su rasgo distintivo es que los comportamientos centrales funcionan sobre estructuras de datos que implementamos nosotros en lugar de colecciones de librería, cada una elegida porque corresponde a un problema real de operación.",
    },
    objective: {
      en: "Show that classic data structures aren't just exam material by using each one to solve a concrete feature inside a full-stack, role-based application.",
      es: "Demostrar que las estructuras de datos clásicas no son solo material de examen, usando cada una para resolver una funcionalidad concreta dentro de una aplicación full-stack basada en roles.",
    },
    approach: [
      { en: "Graph of attractions (nodes) and weighted paths (edges); Dijkstra computes the shortest route.", es: "Grafo de atracciones (nodos) y senderos con peso (aristas); Dijkstra calcula la ruta más corta." },
      { en: "Priority queue for virtual lines, where Fast-Pass visitors go before general tickets.", es: "Cola de prioridad para filas virtuales, donde los visitantes Fast-Pass pasan antes que los generales." },
      { en: "Linked list for visit history, custom set for duplicate-free favorites, BST for attraction search.", es: "Lista enlazada para el historial, conjunto propio para favoritos sin duplicados y árbol binario para buscar atracciones." },
      { en: "Spring Boot layered backend (controllers, services, repositories, DTOs) over PostgreSQL, containerized with Docker Compose.", es: "Backend por capas en Spring Boot (controladores, servicios, repositorios, DTOs) sobre PostgreSQL, en contenedores con Docker Compose." },
    ],
    architecture: [
      { title: { en: "Client", es: "Cliente" }, items: ["React + Vite", "React Flow map", "Role-based routes"] },
      { title: { en: "API", es: "API" }, items: ["Spring Boot REST", "16 controllers", "DTO layer"] },
      { title: { en: "Core", es: "Núcleo" }, items: ["GrafoParque + Dijkstra", "Priority queue", "Linked list · Set · BST"] },
      { title: { en: "Data", es: "Datos" }, items: ["PostgreSQL 16", "Spring Data JPA", "Docker Compose"] },
    ],
    implementation: [
      {
        title: { en: "The map is the graph", es: "El mapa es el grafo" },
        body: {
          en: "The same graph that powers routing feeds the React Flow visualization: attractions become nodes colored by state, paths become edges, and shortcuts are labeled.",
          es: "El mismo grafo que calcula rutas alimenta la visualización en React Flow: las atracciones son nodos coloreados por estado, los senderos son aristas y los atajos van etiquetados.",
        },
      },
      {
        title: { en: "Operations that react to data", es: "Operación que reacciona a los datos" },
        body: {
          en: "Attractions crossing a visitor threshold raise maintenance alerts; weather alerts close affected attractions automatically; reports aggregate revenue, wait times and the most-visited rides.",
          es: "Las atracciones que superan un umbral de visitantes generan alertas de mantenimiento; las alertas climáticas cierran automáticamente las atracciones afectadas; los reportes agregan ingresos, tiempos de espera y atracciones más visitadas.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "Hand-written structures, tested in isolation", es: "Estructuras propias, probadas de forma aislada" },
        body: {
          en: "Writing our own structures was the academic goal, so each one has its own unit tests separate from the web layer before it is wired into a service.",
          es: "Escribir nuestras propias estructuras era el objetivo académico, así que cada una tiene pruebas unitarias propias, separadas de la capa web, antes de conectarse a un servicio.",
        },
      },
      {
        title: { en: "A demo loader for realistic data", es: "Un cargador de datos de demostración" },
        body: {
          en: "An admin endpoint seeds 9 zones, 22 attractions, 30 visitors and staff idempotently, so the system can be explored with realistic data in seconds.",
          es: "Un endpoint de administración carga de forma idempotente 9 zonas, 22 atracciones, 30 visitantes y empleados, para explorar el sistema con datos realistas en segundos.",
        },
      },
    ],
    facts: [
      { value: "5", label: { en: "custom data structures", es: "estructuras de datos propias" } },
      { value: "3", label: { en: "roles: admin, operator, visitor", es: "roles: admin, operador, visitante" } },
      { value: "22", label: { en: "attractions in the demo graph", es: "atracciones en el grafo de demo" } },
    ],
  },
  {
    slug: "sga",
    number: "07",
    name: "SGA",
    category: { en: "Java · Domain-Driven Design · Management", es: "Java · Diseño guiado por el dominio · Gestión" },
    filters: ["fullstack", "backend"],
    featured: false,
    year: "2026",
    context: { en: "Advanced Programming, Universidad del Quindío · team of 3", es: "Programación Avanzada, Universidad del Quindío · equipo de 3" },
    role: { en: "Co-developer: domain model, backend and frontend", es: "Co-desarrollador: modelo de dominio, backend y frontend" },
    tagline: {
      en: "Sistema de Gestión de Alojamiento — reservations, folios and daily operations for a tourist apartment complex.",
      es: "Sistema de Gestión de Alojamiento — reservas, folios y operación diaria de un alojamiento turístico.",
    },
    summary: {
      en: "A deployed accommodation management system for guests, front desk, housekeeping and admins. Spring Boot 4 with a rich domain model — aggregates and value objects — behind ports and use cases, JWT security, PostgreSQL on Neon and a React + TypeScript frontend.",
      es: "Un sistema de gestión de alojamiento desplegado para huéspedes, recepción, personal de servicio y administración. Spring Boot 4 con un modelo de dominio rico — agregados y objetos de valor — detrás de puertos y casos de uso, seguridad JWT, PostgreSQL en Neon y frontend en React + TypeScript.",
    },
    stack: ["Java 25", "Spring Boot 4.1", "Spring Security", "OAuth2 Resource Server (JWT)", "MapStruct", "PostgreSQL", "Neon", "React", "TypeScript", "Vite", "Render", "Vercel"],
    live: "https://sga-sistema-gestion-alojamiento.vercel.app",
    repo: "https://github.com/Jose15z/SGA-Sistema-Gestion-Alojamiento",
    accent: "#E3C77A",
    visual: "sga",
    cover: {
      src: "/images/projects/sga/catalog.webp",
      alt: {
        en: "SGA guest view: apartment search with dates and occupants, and cards for available apartments",
        es: "Vista de huésped en SGA: búsqueda de apartamentos por fechas y ocupantes, y tarjetas de apartamentos disponibles",
      },
      ...D,
    },
    gallery: [
      { src: "/images/projects/sga/catalog.webp", alt: { en: "Available apartments for the selected stay", es: "Apartamentos disponibles para la estancia seleccionada" }, ...D },
      { src: "/images/projects/sga/apartment.webp", alt: { en: "Apartment detail with seasonal rates and an official quote", es: "Detalle de apartamento con tarifas por temporada y cotización oficial" }, ...D },
      { src: "/images/projects/sga/folios.webp", alt: { en: "Reservations and folios with charges, payments and balance", es: "Reservas y folios con cargos, pagos y saldo" }, ...D },
      { src: "/images/projects/sga/front-desk.webp", alt: { en: "Front desk view: arrivals, departures and recent reservations", es: "Recepción del día: llegadas, salidas y reservas recientes" }, ...D },
      { src: "/images/projects/sga/housekeeping.webp", alt: { en: "Housekeeping: apartment preparation status", es: "Preparación de apartamentos" }, ...D },
      { src: "/images/projects/sga/login-live.webp", alt: { en: "Live sign-in page of the deployed app", es: "Inicio de sesión de la app desplegada" }, ...D },
      { src: "/images/projects/sga/mobile-catalog.webp", alt: { en: "Mobile apartment search", es: "Búsqueda de apartamentos en móvil" }, ...M },
    ],
    overview: {
      en: "SGA centralizes availability, reservations and daily operations for Siete Raíces, a tourist apartment complex in Armenia, Quindío. Guests search and book; the front desk manages arrivals, departures, direct bookings and folios; housekeeping tracks apartment preparation; administrators manage internal users.",
      es: "SGA centraliza la disponibilidad, las reservas y la operación diaria de Siete Raíces, un alojamiento de apartamentos turísticos en Armenia, Quindío. Los huéspedes buscan y reservan; recepción gestiona llegadas, salidas, reservas directas y folios; el personal de servicio controla la preparación; y la administración gestiona usuarios internos.",
    },
    objective: {
      en: "Model a real hospitality business faithfully enough that its rules — seasonal rates, cancellation policies, capacity, folio balances — live in the domain, not scattered across controllers.",
      es: "Modelar un negocio hotelero real con la fidelidad suficiente para que sus reglas — tarifas por temporada, políticas de cancelación, capacidad, saldos de folio — vivan en el dominio y no dispersas en los controladores.",
    },
    approach: [
      { en: "Domain layer with 8 entities and 38 value objects (Money, Stay, Rate, Season, ReservationCode…) enforcing invariants per aggregate.", es: "Capa de dominio con 8 entidades y 38 objetos de valor (Dinero, Estancia, Tarifa, Temporada, CódigoReserva…) que protegen las invariantes de cada agregado." },
      { en: "Application layer of use cases and ports; infrastructure adapters for JPA persistence, REST, security and notifications.", es: "Capa de aplicación con casos de uso y puertos; adaptadores de infraestructura para persistencia JPA, REST, seguridad y notificaciones." },
      { en: "JWT resource-server security with a role matrix; BCrypt passwords; OpenAPI contract with Swagger UI.", es: "Seguridad JWT como resource server con matriz de roles; contraseñas con BCrypt; contrato OpenAPI con Swagger UI." },
    ],
    architecture: [
      { title: { en: "Client", es: "Cliente" }, items: ["React + TypeScript", "Role-based workspaces"] },
      { title: { en: "Infrastructure", es: "Infraestructura" }, items: ["REST + MapStruct", "JWT · BCrypt", "JPA adapters"] },
      { title: { en: "Application", es: "Aplicación" }, items: ["Use cases", "Ports"] },
      { title: { en: "Domain", es: "Dominio" }, items: ["8 entities", "38 value objects", "Domain services"] },
    ],
    implementation: [
      {
        title: { en: "Tested business rules", es: "Reglas de negocio probadas" },
        body: {
          en: "The backend has 495 test methods across 55 test classes, plus a Postman collection of 185 requests and 349 assertions covering every 409 business rule and the 400/401/403/404 paths.",
          es: "El backend tiene 495 métodos de prueba en 55 clases, además de una colección Postman de 185 solicitudes y 349 aserciones que cubre cada regla 409 y los casos 400/401/403/404.",
        },
      },
      {
        title: { en: "Cloud deployment", es: "Despliegue en la nube" },
        body: {
          en: "Vercel serves the frontend, Render runs the Dockerized API, and Neon hosts PostgreSQL through dedicated Spring profiles.",
          es: "Vercel sirve el frontend, Render ejecuta la API en Docker y Neon aloja PostgreSQL mediante perfiles de Spring dedicados.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "The domain doesn't know the user", es: "El dominio no conoce al usuario" },
        body: {
          en: "Security concepts (users, roles, password policy) live in their own application module, so the hospitality domain stays focused on stays, rates and folios.",
          es: "Los conceptos de seguridad (usuarios, roles, política de contraseñas) viven en su propio módulo de aplicación, para que el dominio hotelero se concentre en estancias, tarifas y folios.",
        },
      },
    ],
    facts: [
      { value: "38", label: { en: "value objects in the domain", es: "objetos de valor en el dominio" } },
      { value: "495", label: { en: "backend test methods", es: "métodos de prueba en el backend" } },
      { value: "4", label: { en: "roles with distinct workspaces", es: "roles con espacios propios" } },
    ],
  },
  {
    slug: "penguins-islands",
    number: "08",
    name: "Penguin's Islands",
    category: { en: "Roblox · Luau · Multiplayer game", es: "Roblox · Luau · Juego multijugador" },
    filters: ["game"],
    featured: false,
    year: "2026",
    context: {
      en: "Personal project · fan-made, inspired by Club Penguin, not affiliated with Disney",
      es: "Proyecto personal · hecho por fans, inspirado en Club Penguin, sin relación con Disney",
    },
    role: { en: "Solo: design, gameplay, server, UI and world building", es: "Solo: diseño, jugabilidad, servidor, interfaz y construcción del mundo" },
    tagline: {
      en: "A social penguin world on Roblox with 21 minigames, igloos, quests and online board games.",
      es: "Un mundo social de pingüinos en Roblox con 21 minijuegos, iglús, misiones y juegos de mesa en línea.",
    },
    summary: {
      en: "An island of 16 outdoor zones and 23 rooms with click-to-walk, a fixed three-quarter camera, penguin customization, shops, igloo decorating, quests and 21 minigames. The server is authoritative: 29 Luau services validate every action, pay coins under hourly caps and run player-vs-player matches.",
      es: "Una isla de 16 zonas exteriores y 23 salas con clic para caminar, cámara fija de tres cuartos, personalización del pingüino, tiendas, decoración de iglús, misiones y 21 minijuegos. Manda el servidor: 29 servicios en Luau validan cada acción, pagan monedas con topes por hora y llevan partidas entre jugadores.",
    },
    stack: ["Luau", "Roblox Studio", "Rojo", "DataStoreService", "Remote events", "Procedural animation"],
    live: "https://www.roblox.com/games/2728442311",
    liveLabel: { en: "Play on Roblox", es: "Jugar en Roblox" },
    accent: "#5BB8F5",
    visual: "penguins",
    cover: {
      src: "/images/projects/penguins-islands/island.webp",
      alt: {
        en: "Aerial view of the island: Town with its coffee shop, night club and gift shop, the igloos, Ski Hill and the Dojo",
        es: "Vista aérea de la isla: Town con la cafetería, la discoteca y la tienda de regalos, los iglús, Ski Hill y el Dojo",
      },
      ...RBX_AERIAL,
    },
    gallery: [
      { src: "/images/projects/penguins-islands/island.webp", alt: { en: "Aerial view of the island around Town, with the igloos, Ski Hill, the Stadium and the Dojo", es: "Vista aérea de la isla alrededor de Town, con los iglús, Ski Hill, el estadio y el Dojo" }, ...RBX_AERIAL },
      { src: "/images/projects/penguins-islands/title.webp", alt: { en: "Title screen with rotating illustrated backgrounds and the Customize penguin and Play now buttons", es: "Pantalla de título con fondos ilustrados que rotan y los botones para personalizar el pingüino y jugar" }, ...RBX },
      { src: "/images/projects/penguins-islands/customize.webp", alt: { en: "Penguin customizer: color palette and tabs for head, face, neck, body, feet, back and hand items", es: "Personalizador del pingüino: paleta de colores y pestañas para cabeza, cara, cuello, cuerpo, pies, espalda y mano" }, ...RBX },
      { src: "/images/projects/penguins-islands/town.webp", alt: { en: "Playing in Town: the player's penguin, the Rookie guide NPC, the zone label, coins and the bottom bar with emotes, snowball and chat", es: "Jugando en Town: el pingüino del jugador, el guía Rookie, el nombre de la zona, las monedas y la barra inferior con emotes, bola de nieve y chat" }, ...RBX },
      { src: "/images/projects/penguins-islands/map.webp", alt: { en: "Illustrated island map with Places, Games, Shops and Pets tabs", es: "Mapa ilustrado de la isla con pestañas de lugares, juegos, tiendas y mascotas" }, ...RBX },
      { src: "/images/projects/penguins-islands/cove.webp", alt: { en: "At the Cove's surf hut, the interaction prompt offers to start Catchin' Waves", es: "En la caseta de surf de la Cove, el aviso de interacción ofrece empezar Catchin' Waves" }, ...RBX },
      { src: "/images/projects/penguins-islands/surf.webp", alt: { en: "Catchin' Waves in play: the penguin surfs the wave with score, timer, balance and pocket meters", es: "Catchin' Waves en juego: el pingüino surfea la ola con puntuación, tiempo y medidores de equilibrio y posición" }, ...RBX },
      { src: "/images/projects/penguins-islands/plaza.webp", alt: { en: "Aerial view of the Plaza with the Pet Shop, the Stage and the Pizza Parlor next to the sea", es: "Vista aérea de la Plaza con la tienda de mascotas, el teatro y la pizzería junto al mar" }, ...RBX_AERIAL },
    ],
    minigames: [
      mg("catchin-waves", "Catchin' Waves", "surfing the wave with balance and pocket meters", "surfeando la ola con medidores de equilibrio y posición", MG_SCENE),
      mg("pizzatron", "Pizzatron 3000", "an order ticket, the conveyor belt and the seven topping bins", "la orden, la banda y los siete recipientes de ingredientes", MG_BOARD),
      mg("bean-counters", "Bean Counters", "catching coffee bags thrown from the truck", "atrapando bolsas de café que lanzan desde el camión", MG_SCENE),
      mg("smoothie-smash", "Smoothie Smash", "bouncing on fruit while orders roll by on the belt", "rebotando sobre la fruta mientras pasan los pedidos en la banda", MG_WIDE),
      mg("ice-fishing", "Ice Fishing", "a hook under the ice, worms left and fish swimming by", "el anzuelo bajo el hielo, los gusanos que quedan y los peces", MG_BOARD),
      mg("find-four", "Find Four", "a match against the Lodge champion", "una partida contra el campeón del Lodge", MG_BOARD),
      mg("mancala", "Mancala", "the board mid-game after an extra turn", "el tablero a mitad de partida tras un turno extra", MG_BOARD),
      mg("chess", "Chess", "a match with a turn clock", "una partida con reloj de turno", { width: 1010, height: 705, device: "desktop" }),
      mg("card-jitsu", "Card-Jitsu", "choosing an element card against an opponent", "eligiendo una carta de elemento contra un rival", MG_SCENE),
      mg("dance-contest", "Dance Contest", "arrows scrolling in four lanes next to the dancing penguin", "flechas en cuatro carriles junto al pingüino que baila", { width: 1035, height: 705, device: "desktop" }),
      mg("thin-ice", "Thin Ice", "a level of ice tiles that melt behind the penguin", "un nivel de baldosas de hielo que se derriten detrás del pingüino", MG_BOARD),
      mg("astro-barrier", "Astro Barrier", "a ship shooting through moving gaps at targets", "una nave disparando entre huecos móviles hacia los blancos", MG_BOARD),
      mg("cart-surfer", "Cart Surfer", "riding a mine cart through the tunnel", "en un carrito por el túnel de la mina", MG_SCENE),
      mg("puffle-roundup", "Puffle Roundup", "herding puffles into the pen before time runs out", "llevando puffles al corral antes de que se acabe el tiempo", MG_WIDE),
      mg("puff-launch", "Puff Launch", "cannons and rings in the Blue Sky level", "cañones y anillos en el nivel Blue Sky", MG_SCENE),
      mg("treasure-hunt", "Treasure Hunt", "digging squares on the map for coins and gems", "excavando casillas del mapa en busca de monedas y gemas", MG_BOARD),
      mg("aqua-grabber", "Aqua Grabber", "a submarine with a claw collecting pearls", "un submarino con garra recogiendo perlas", MG_WIDE),
      mg("hydro-hopper", "Hydro Hopper", "towed on a tube behind a speedboat", "remolcado en un flotador detrás de una lancha", MG_SCENE),
      mg("jet-pack-adventure", "Jet Pack Adventure", "flying for coins while watching the fuel", "volando por monedas mientras se cuida el combustible", MG_BOARD),
      mg("sled-racing", "Sled Racing", "crossing the last checkpoint of the hill race", "cruzando el último punto de control de la carrera", MG_SCENE),
      mg("snowball-fight", "Snowball Fight", "two teams between the snow forts", "dos equipos entre los fuertes de nieve", MG_SCENE),
    ],
    overview: {
      en: "Penguin's Islands is a social world where players walk an island of snowy zones, enter rooms through their doors, customize a penguin, decorate an igloo, follow quests and play minigames for coins. It is a personal project built entirely with Roblox parts and Luau, published on Roblox.",
      es: "Penguin's Islands es un mundo social donde los jugadores recorren una isla de zonas nevadas, entran a las salas por sus puertas, personalizan un pingüino, decoran un iglú, siguen misiones y juegan minijuegos por monedas. Es un proyecto personal construido solo con piezas de Roblox y Luau, publicado en Roblox.",
    },
    objective: {
      en: "Build a large multiplayer game that stays fair and maintainable: every reward decided on the server, every system behind a small module, and the whole world rebuildable from scripts.",
      es: "Construir un juego multijugador grande que siga siendo justo y mantenible: cada recompensa la decide el servidor, cada sistema vive en un módulo pequeño y todo el mundo se puede reconstruir desde scripts.",
    },
    approach: [
      { en: "One server Script and one LocalScript; everything else is a ModuleScript started by a loader in two phases (Init, then Start).", es: "Un solo Script de servidor y un solo LocalScript; todo lo demás son ModuleScripts que arranca un cargador en dos fases (Init y luego Start)." },
      { en: "Source in Rojo-compatible folders, pushed to Studio by a tool, plus build scripts that generate the terrain, the penguin model, the world and the rooms.", es: "Código en carpetas compatibles con Rojo, subido a Studio con una herramienta, y scripts que generan el terreno, el modelo del pingüino, el mundo y las salas." },
      { en: "All configurable content (rooms, items, shops, minigames, quests, events, audio) lives in data modules instead of code.", es: "Todo el contenido configurable (salas, objetos, tiendas, minijuegos, misiones, eventos, audio) vive en módulos de datos y no en el código." },
    ],
    architecture: [
      { title: { en: "Client", es: "Cliente" }, items: ["31 controllers", "Click-to-walk camera", "Minigame screens", "Procedural penguin animation"] },
      { title: { en: "Network", es: "Red" }, items: ["Remotes declared once", "Rate limits", "Server-side Guard checks"] },
      { title: { en: "Server", es: "Servidor" }, items: ["29 services", "Match and minigame sessions", "Economy with hourly caps", "Event bus"] },
      { title: { en: "Data", es: "Datos" }, items: ["DataStore with session lock", "Versioned schema", "Migrations"] },
    ],
    implementation: [
      {
        title: { en: "Online board games", es: "Juegos de mesa en línea" },
        body: {
          en: "Find Four, Mancala and Card-Jitsu can be played against the computer or another player through a queue or a direct challenge. The rules are pure Luau modules shared by server and client; the server keeps the match state, checks every move, runs the turn clock and pays the result.",
          es: "Find Four, Mancala y Card-Jitsu se juegan contra la computadora o contra otro jugador, por cola o con un reto directo. Las reglas son módulos de Luau puro compartidos por servidor y cliente; el servidor guarda el estado de la partida, comprueba cada jugada, lleva el reloj de turno y paga el resultado.",
        },
      },
      {
        title: { en: "Minigame sessions the server can trust", es: "Sesiones de minijuego que el servidor puede creer" },
        body: {
          en: "A minigame only starts next to its machine, with a random token and seed. On finish the server rejects too-short runs, caps the score by elapsed time and applies per-game and total hourly coin limits.",
          es: "Un minijuego solo empieza junto a su máquina, con un token y una semilla aleatorios. Al terminar, el servidor rechaza partidas demasiado cortas, limita la puntuación según el tiempo jugado y aplica topes de monedas por hora por juego y en total.",
        },
      },
      {
        title: { en: "A world built from scripts", es: "Un mundo construido desde scripts" },
        body: {
          en: "Terrain, the penguin model, clothing, outdoor zones and the 23 rooms are generated by build scripts, so a change to a room or a material can be rebuilt instead of edited by hand.",
          es: "El terreno, el modelo del pingüino, la ropa, las zonas exteriores y las 23 salas los generan scripts, así que un cambio en una sala o un material se reconstruye en lugar de editarse a mano.",
        },
      },
    ],
    decisions: [
      {
        title: { en: "Clients send intentions, not results", es: "Los clientes envían intenciones, no resultados" },
        body: {
          en: "In versus matches clients only draw what they receive and send moves; the server decides. In solo games the client reports a score, but the server bounds it by time and caps the coins it pays.",
          es: "En las partidas versus los clientes solo dibujan lo que reciben y envían jugadas; el servidor decide. En los juegos en solitario el cliente informa una puntuación, pero el servidor la acota por tiempo y limita las monedas que paga.",
        },
      },
      {
        title: { en: "An event bus to break cycles", es: "Un bus de eventos para romper ciclos" },
        body: {
          en: "Services call each other with plain requires, and switch to a shared event bus only where that would create circular dependencies, such as quests and rewards.",
          es: "Los servicios se llaman con require directo y solo usan un bus de eventos compartido donde eso crearía dependencias circulares, como en misiones y recompensas.",
        },
      },
    ],
    facts: [
      { value: "21", label: { en: "minigames", es: "minijuegos" } },
      { value: "23", label: { en: "rooms plus 16 outdoor zones", es: "salas y 16 zonas exteriores" } },
      { value: "29", label: { en: "server services in Luau", es: "servicios de servidor en Luau" } },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
