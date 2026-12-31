<div align="center">

<a href="https://jose15z.vercel.app"><img src=".github/profile/banner.svg" alt="Jose Manuel Rodriguez Ospina — Software Engineer focused on backend, full-stack and AI-powered software" width="100%"></a>

**🇬🇧 English** · [🇪🇸 Español](README.es.md)

<a href="https://jose15z.vercel.app"><img src="https://img.shields.io/badge/Portfolio-jose15z.vercel.app-8B7CFF?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio"></a>
<a href="https://www.linkedin.com/in/jose-manuel-rodriguez-ospina-918b8a356/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="mailto:rodriguezospinajosemanuel@gmail.com"><img src="https://img.shields.io/badge/Email-Write_me-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
<a href="public/documents/Jose_Manuel_Rodriguez_Ospina_Resume.pdf"><img src="https://img.shields.io/badge/Resume-PDF-F4F3F8?style=for-the-badge&logo=readthedocs&logoColor=0B0B10" alt="Resume"></a>

</div>

<br>

<table>
<tr>
<td width="140" valign="top"><img src="public/images/profile/avatar.webp" width="128" alt="Jose Manuel Rodriguez Ospina"></td>
<td valign="top">

### Hi, I'm Jose Manuel 👋

I'm a software engineer focused on **backend systems**, **full-stack development** and **AI-powered applications**. I enjoy solving complex problems, exploring new technologies and building products that work beyond the prototype.

`Backend · Full-stack · AI` &nbsp;·&nbsp; 📍 Armenia, Quindío, Colombia &nbsp;·&nbsp; 🟢 Open to remote & international roles

</td>
</tr>
</table>

> [!TIP]
> This page is interactive: click any **▸ section** to expand it. For the full experience, with case studies, galleries and an explorable skills map, visit **[jose15z.vercel.app](https://jose15z.vercel.app)**.

<p align="center">
<a href="#-about-me">About</a> ·
<a href="#-experience">Experience</a> ·
<a href="#-selected-work">Projects</a> ·
<a href="#-skills">Skills</a> ·
<a href="#-how-i-work">How I work</a> ·
<a href="#-lets-talk">Contact</a>
</p>

---

## 🧭 About me

**Curious by nature. Engineer by practice.**

I'm a Systems and Computing Engineering student who enjoys building software beyond the classroom. From backend systems and full-stack applications to AI-powered products and interactive experiences, I like understanding how things work under the hood and turning ideas into functional products.

Reviewing other people's code professionally taught me to read critically, explain problems clearly and care about the details that make software correct. I bring that same habit to my own projects: tests, documented decisions and deployments that actually run.

| | |
| --- | --- |
| 📍 **Location** | Armenia, Quindío, Colombia |
| 🎓 **Studying** | B.Sc. Systems & Computing Engineering, Universidad del Quindío · expected Dec 2028 |
| 🗣️ **Languages** | Spanish (native) · English (C1) |
| 🕒 **Timezone** | UTC−5, overlaps US hours |
| 🎯 **Focus** | Backend · Full-stack · AI |

---

## 💼 Experience

```mermaid
timeline
    title Path so far
    2024 : Early 2024 · First-semester game, Al Rescate (Unity · C#)
    2025 : Started independent software development
         : Apr · AI Code Reviewer & Model Evaluator at Outlier AI (Scale AI)
    2026 : Shipped Macro Garden, Couples Tracker and SGA to production
         : BikeGO, Tech Park UQ and Drift Detector
         : Sep · Outlier AI contract ends
    2028 : Expected graduation, Universidad del Quindío
```

<details open>
<summary><b>AI Code Reviewer & Model Evaluator</b> · Outlier AI (Scale AI) · <i>Apr 2025 – Sep 2026 · Remote contract</i></summary>
<br>

I worked on AI training and software-engineering evaluation projects: reviewing AI-generated code, assessing technical implementations and giving structured engineering feedback that shapes how models write software.

- Reviewed Python, JavaScript and Java solutions for bugs, incorrect logic, architectural weaknesses and unmet requirements.
- Assessed code and model responses against technical rubrics, and helped refine the prompts and evaluation criteria used in code-review workflows.
- Wrote clear, detailed feedback in English explaining what was wrong, why, and how to correct it.
- Worked across different programming environments and repositories, reading unfamiliar code quickly and critically.

`Code review` `LLM evaluation` `Python` `JavaScript` `Java` `Rubric design` `Technical writing`
</details>

<details>
<summary><b>Independent Software Development</b> · Personal & academic projects · <i>2025 – present</i></summary>
<br>

I design, build and ship my own products end to end, from data model and API to interface, tests and deployment.

- Shipped full-stack products to production on Vercel, Render and Neon. Macro Garden, Couples Tracker and SGA are live.
- Built REST APIs with authentication and authorization in Spring Boot and FastAPI, and integrated external services like Gemini and OpenFoodFacts.
- Designed relational schemas with versioned migrations, and tested them with JUnit, Testcontainers and browser end-to-end suites.

`Product development` `APIs` `Databases` `Deployment` `Testing` `Ownership`
</details>

<details>
<summary><b>🎓 B.Sc. Systems and Computing Engineering</b> · Universidad del Quindío · <i>expected December 2028</i></summary>
<br>

Coursework projects featured below include BikeGO (Software Engineering II), Tech Park UQ (Data Structures), SGA (Advanced Programming) and Al Rescate (first semester).
</details>

---

## 🚀 Selected work

> Products, systems and experiments I've built along the way. Expand a project to see what it does and how it's built.

<details>
<summary><b>🥗 Macro Garden: a nutrition tracker that logs meals from a barcode, a search or a photo</b></summary>

<a href="https://mcrmt.vercel.app"><img src="public/images/projects/macro-garden/camp.webp" alt="Macro Garden's camp of original creatures, with today's calories and macros, quests and the food log alongside"></a>

Scan a barcode, search a product or photograph a plate: Macro Garden turns it into calories and macros and tracks them against personal goals. An optional camp of original creatures sits beside the diary.

- REST API in **FastAPI** with bearer-token auth, PBKDF2 password hashing and revocable opaque tokens.
- Nutrition normalized per 100 g; macros are computed at read time, so correcting a food fixes every past entry.
- Pluggable AI photo recognition with a **Gemini** model cascade that falls through when a model is overloaded or retired.
- Deployed on Vercel (SPA), Render (API) and Neon PostgreSQL, auto-deployed from `main`.

| 3 ways to log | 2.9M+ products via OpenFoodFacts | EN/ES installable PWA |
| :-: | :-: | :-: |

`Python` `FastAPI` `React 19` `PostgreSQL` `Neon` `Gemini API` · Independent product, 2026 · **[Live demo](https://mcrmt.vercel.app)** · **[Code](https://github.com/Jose15z/macromate)**
</details>

<details>
<summary><b>💞 Couples Tracker: a consent-first relationship app where privacy is enforced by the API</b></summary>

<a href="https://couplestracker.vercel.app"><img src="public/images/projects/couplestracker/home.webp" alt="Couples Tracker home inside its device-style frame, with the relationship card, check-in streak and upcoming dates"></a>

Track a partner's cycle with their consent, relationship milestones and daily check-ins, with context-aware suggestions, in an interface that works like a pocket dex.

- Layered **Spring Boot 3.5** backend; every query is filtered by the authenticated user.
- A foreign resource answers **404, not 403**, so IDs can't be probed.
- Consent modeled as revocable per-scope grants (cycle, check-ins).
- Short-lived JWT access tokens plus hashed, rotating, revocable refresh tokens; login rate limiting.
- Integration tests on real PostgreSQL via **Testcontainers**, covering IDOR, consent and opt-in rules.

| 11 Flyway migrations | 2 consent scopes | 15 min access-token lifetime |
| :-: | :-: | :-: |

`Java` `Spring Boot` `Spring Security` `React + TS` `PostgreSQL` `Flyway` `Testcontainers` · Independent product, 2026 · **[Live demo](https://couplestracker.vercel.app)** · **[Code](https://github.com/Jose15z/CouplesTracker)**
</details>

<details>
<summary><b>🏨 SGA: reservations, folios and daily operations for a tourist apartment complex</b></summary>

<a href="https://sga-sistema-gestion-alojamiento.vercel.app"><img src="public/images/projects/sga/catalog.webp" alt="SGA guest view: apartment search with dates and occupants, and cards for available apartments"></a>

*Sistema de Gestión de Alojamiento.* A deployed accommodation management system for guests, front desk, housekeeping and admins.

- **Spring Boot 4** with a rich domain model (aggregates and value objects) behind ports and use cases.
- JWT security, PostgreSQL on Neon, React + TypeScript frontend.

| 38 value objects | 495 backend test methods | 4 roles with distinct workspaces |
| :-: | :-: | :-: |

`Java` `Spring Boot` `DDD` `React + TS` `PostgreSQL` · Advanced Programming, team of 3 · **[Live demo](https://sga-sistema-gestion-alojamiento.vercel.app)** · **[Code](https://github.com/Jose15z/SGA-Sistema-Gestion-Alojamiento)**
</details>

<details>
<summary><b>🚲 BikeGO: an e-bike rental platform traced from 42 requirements to code and tests</b></summary>

<img src="public/images/projects/bikego/map.webp" alt="BikeGO explore screen: map of Armenia with nearby bikes and their battery levels">

QR rentals, nearby-bike maps over real OpenStreetMap data, ride completion inside allowed zones, billing with debts and receipts, incident reports and fleet maintenance.

- Every requirement mapped to a class, an endpoint and an automated test.
- Pessimistic row locks prevent two people from unlocking the same bike at once.
- Payment gateway, IoT lock and notifications behind interfaces with simulated adapters.

| 42 requirements traced | 25 browser E2E scenarios passing | 520 bikes across 52 stations |
| :-: | :-: | :-: |

`Java 17` `Spring Boot` `React + TS` `Leaflet` `H2` · Software Engineering II, team of 2 · **[Live demo](https://bikego-armenia.vercel.app)** · **[Code](https://github.com/Jose15z/bikego-prototipo)**
</details>

<details>
<summary><b>🎢 Tech Park UQ: an amusement-park operations system built on hand-written data structures</b></summary>

<img src="public/images/projects/tech-park/home.webp" alt="Tech Park UQ home screen">

Visitors, attractions, zones, staff, virtual queues, weather alerts, maintenance and reports for three roles.

- Custom graph, priority queue, linked list, set and BST implementations.
- Interactive React Flow park map with Dijkstra routes.

| 5 custom data structures | 3 roles | 22 attractions in the demo graph |
| :-: | :-: | :-: |

`Java` `Spring Boot` `PostgreSQL` `React` `React Flow` · Data Structures final project, team of 2 · **[Code](https://github.com/Jose15z/tech-park-uq)**
</details>

<details>
<summary><b>📉 Drift Detector: a CLI that catches silent quality drift in human-in-the-loop pipelines</b></summary>
<br>

Automated decisions can degrade quietly when a policy changes, data shifts or a model version updates. Drift Detector compares a recent 7-day window against a 21-day baseline across approval rate, manual-review load, average confidence and human-vs-automation disagreement, then writes a readable report and a JSON alert payload.

| 7 / 21 day windows | 4 monitored metrics | Markdown + JSON outputs |
| :-: | :-: | :-: |

`Python` `Data monitoring` `CLI` · Independent tool, 2026 · **[Code](https://github.com/Jose15z/drift-detector)**
</details>

<details>
<summary><b>🐶 Al Rescate: Una Aventura Canina, a 2D platformer built in Unity</b></summary>
<br>

My first-semester game, and the project where programming became something I could play. It has physics-based movement, patrolling enemies, collectible cards, respawns and level transitions, written in C# for Unity and exported for Windows and Android.

| 10 C# scripts | Windows & Android | 2D multi-level platformer |
| :-: | :-: | :-: |

`C#` `Unity` · First semester, early 2024 · **[Code](https://github.com/Jose15z/AlRescate-UnaAventuraCanina)**
</details>

<details>
<summary><b>🐧 Penguin's Islands: a social penguin world on Roblox</b></summary>
<br>

<a href="https://www.roblox.com/games/2728442311"><img src="public/images/projects/penguins-islands/island.webp" alt="Aerial view of the Penguin's Islands map around Town, with the igloos, Ski Hill and the Dojo"></a>

A personal Roblox game, fan-made and inspired by Club Penguin (not affiliated with Disney). Players walk an island of snowy zones and rooms, customize a penguin, decorate igloos, follow quests and play minigames for coins. Find Four, Mancala and Card-Jitsu can also be played online against other players. The server decides every reward and match result.

| 21 minigames | 23 rooms + 16 zones | 29 server services |
| :-: | :-: | :-: |

`Luau` `Roblox Studio` `Rojo` `DataStoreService` · Personal project, 2026 · **[Play on Roblox](https://www.roblox.com/games/2728442311)**
</details>

<p align="center"><a href="https://jose15z.vercel.app/#work"><b>→ Read the full case studies on my portfolio</b></a></p>

---

## 🛠 Skills

<p>
<img src="https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white" alt="Java">
<img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/C%23-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt="C#">
<img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white" alt="Spring Boot">
<img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI">
<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL">
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker">
<img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
<img src="https://img.shields.io/badge/Gemini_API-8E75B2?style=flat-square&logo=googlegemini&logoColor=white" alt="Gemini API">
<img src="https://img.shields.io/badge/Unity-000000?style=flat-square&logo=unity&logoColor=white" alt="Unity">
</p>

<img src=".github/profile/skills.svg" alt="Skills grouped into languages, backend, frontend and games, databases, tools and infra, and AI and data, with a bar showing how many of my 7 portfolio projects use each one" width="100%">

<details>
<summary><b>Where each skill is used</b></summary>
<br>

| Skill | Used in |
| --- | --- |
| Java · Spring Boot | Couples Tracker, BikeGO, Tech Park UQ, SGA |
| Python | Macro Garden (FastAPI), Drift Detector |
| React | Macro Garden, Couples Tracker, BikeGO, Tech Park UQ, SGA |
| PostgreSQL | Macro Garden, Couples Tracker, Tech Park UQ, SGA |
| JUnit & Testcontainers | Couples Tracker, BikeGO, Tech Park UQ, SGA |
| Docker | Couples Tracker, Tech Park UQ, SGA |
| Gemini API · prompt engineering | Macro Garden |
| LLM evaluation | Professional work at Outlier AI |
| C# · Unity | Al Rescate |
</details>

---

## 🧩 How I work

I value **curiosity, ownership, continuous learning and getting things done**. I'm comfortable stepping into unfamiliar problems, figuring things out and doing the work required to ship.

| 🔍 Curiosity | 🧱 Ownership | 📚 Continuous learning | ✅ Getting things done |
| --- | --- | --- | --- |
| I want to know how it works under the hood, not just that it works. | From the schema to the deploy, I treat the whole thing as mine. | Unfamiliar stack? I read the docs and build something small first. | Tests, documented decisions and software that actually ships. |

---

## 📬 Let's talk

I'm always open to interesting engineering challenges, collaborations and international opportunities. **Let's build something worth remembering.**

<p>
<a href="mailto:rodriguezospinajosemanuel@gmail.com">✉️ rodriguezospinajosemanuel@gmail.com</a> ·
<a href="https://www.linkedin.com/in/jose-manuel-rodriguez-ospina-918b8a356/">LinkedIn</a> ·
<a href="https://jose15z.vercel.app">Portfolio</a> ·
<a href="public/documents/Jose_Manuel_Rodriguez_Ospina_Resume.pdf">Resume (PDF)</a>
</p>

<details>
<summary><sub>About this repository</sub></summary>
<br>

This repository also holds the source of my portfolio site (Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion). To run it locally, see [DEVELOPMENT.md](DEVELOPMENT.md).
</details>
