# MATUDI Engineering Library

A persistent engineering knowledge base for learning, experimentation, project delivery, and reuse.

**Learn → Document → Store → Reuse → Improve**

## Purpose
Capture technical knowledge discovered while building projects. Each entry should explain the problem, reasoning, implementation, limitations, evidence, and safe reuse conditions.

## Workflow
1. Before a project, search this library for relevant knowledge and patterns.
2. During implementation, record meaningful discoveries.
3. After validation, document exactly what was tested and what remains untested.
4. Reuse and improve existing material; record regressions and lessons.

## Structure
- `knowledge/` — concepts, research, technical explanations
- `patterns/` — reusable components and implementation patterns
- `experiments/` — prototypes, comparisons, measurements
- `projects/` — case studies, architecture decisions, post-mortems
- `standards/` — engineering, security, accessibility, performance, QA
- `templates/` — consistent documentation templates
- `research/` — discovery logs, source evaluations, tool investigations

## Evidence labels
- **VERIFIED** — tested or confirmed against an authoritative source, with evidence.
- **PARTIALLY VERIFIED** — only some parts checked; remaining gaps are listed.
- **UNVERIFIED** — proposal, hypothesis, or information not independently checked.

Never claim a test, benchmark, audit, or deployment that was not performed. Keep secrets and personal data out of Git history. Respect third-party licenses and attribution.

## Knowledge lifecycle
`Proposed → Experimental → Tested → Reviewed → Reusable`

Not every note must become reusable. Keep experimental knowledge clearly labelled.


## Start here
- [Library Completion Audit & Execution Gates](standards/LIBRARY-COMPLETION-AUDIT.md)
- [Engineering Experiment Report Template](templates/ENGINEERING-EXPERIMENT-REPORT.md)
- [Advanced Audio Engineering & Interactive Sound — Round 16](research/ROUND-16-ADVANCED-AUDIO-ENGINEERING-INTERACTIVE-SOUND.md)
- [Web Audio API Graph Architecture](knowledge/WEB-AUDIO-API-GRAPH-ARCHITECTURE.md)
- [Audio Scheduling & Animation Synchronization](knowledge/WEB-AUDIO-SCHEDULING-SYNC.md)
- [Audio-Reactive Visuals — FFT & Beat Detection](knowledge/WEB-AUDIO-REACTIVE-VISUALS-FFT.md)
- [Three.js Spatial Audio](knowledge/WEB-THREEJS-SPATIAL-AUDIO.md)
- [Audio UX — Autoplay & Latency](knowledge/WEB-AUDIO-UX-AUTOPLAY-LATENCY.md)
- [AudioWorklet & Audio Performance](knowledge/WEB-AUDIO-WORKLETS-PERFORMANCE.md)
- [Interactive Audio QA Checklist](templates/INTERACTIVE-AUDIO-QA-CHECKLIST.md)
- [Advanced Animation & Motion Engineering — Round 15](research/ROUND-15-ADVANCED-ANIMATION-MOTION-ENGINEERING.md)
- [Motion System Architecture](knowledge/WEB-MOTION-SYSTEM-ARCHITECTURE.md)
- [GSAP Timelines & ScrollTrigger Patterns](knowledge/WEB-GSAP-TIMELINES-SCROLLTRIGGER-PATTERNS.md)
- [Spring Physics for UI & Motion](knowledge/WEB-SPRING-PHYSICS-MOTION.md)
- [Rive Interactive Animation & State Machines](knowledge/WEB-RIVE-INTERACTIVE-STATE-MACHINES.md)
- [3D Camera Choreography & Animation](knowledge/WEB-3D-CAMERA-CHOREOGRAPHY-ANIMATION.md)
- [Animation Frame Pacing & Accessibility](knowledge/WEB-ANIMATION-FRAME-PACING-ACCESSIBILITY.md)
- [Motion System Review Checklist](templates/MOTION-SYSTEM-REVIEW-CHECKLIST.md)
- [Advanced 3D Engineering & Real-Time Graphics — Round 14](research/ROUND-14-ADVANCED-3D-ENGINEERING-REALTIME-GRAPHICS.md)
- [WebGL vs WebGPU — Renderer Selection](knowledge/WEB-WEBGL-WEBGPU-RENDERER-CHOICE.md)
- [Shader Fundamentals — GLSL, ShaderMaterial & TSL](knowledge/WEB-SHADERS-GLSL-TSL-FUNDAMENTALS.md)
- [PBR, Lighting & Color Management](knowledge/WEB-PBR-LIGHTING-COLOR-MANAGEMENT.md)
- [Real-Time Rendering Pipeline & Post-Processing](knowledge/WEB-REALTIME-RENDERING-POSTPROCESSING.md)
- [GPU Compute, Particles & Simulation](knowledge/WEB-GPU-COMPUTE-PARTICLES-SIMULATION.md)
- [3D Mathematics — Transforms, Camera & Coordinate Spaces](knowledge/WEB-3D-MATH-TRANSFORMS-CAMERA-SPACES.md)
- [Real-Time 3D Engineering QA Checklist](templates/REALTIME-3D-ENGINEERING-QA.md)
- [Advanced Performance Engineering — Round 13](research/ROUND-13-ADVANCED-PERFORMANCE-ENGINEERING.md)
- [Performance Measurement & Profiling](knowledge/WEB-PERFORMANCE-MEASUREMENT-PROFILING.md)
- [CPU & Main-Thread JavaScript Performance](knowledge/WEB-CPU-MAIN-THREAD-JAVASCRIPT.md)
- [GPU & Three.js Rendering Optimization](knowledge/WEB-GPU-THREEJS-RENDERING-OPTIMIZATION.md)
- [Browser Memory, Lifecycle & Leak Detection](knowledge/WEB-MEMORY-LIFECYCLE-LEAKS.md)
- [Network, Asset Loading & Caching](knowledge/WEB-NETWORK-ASSET-LOADING-CACHING.md)
- [Mobile Performance, Thermal Stability & Battery](knowledge/WEB-MOBILE-PERFORMANCE-THERMAL-BATTERY.md)
- [Performance Baseline & Regression Template](templates/PERFORMANCE-BASELINE-AND-REGRESSION.md)
- [Advanced Engineering Patterns — Round 12](research/ROUND-12-ADVANCED-ENGINEERING-PATTERNS.md)
- [Software Architecture Patterns](knowledge/WEB-ARCHITECTURE-PATTERNS.md)
- [Practical Design Patterns](knowledge/WEB-DESIGN-PATTERNS-PRACTICAL.md)
- [Reusable Components & Abstraction Boundaries](knowledge/WEB-REUSABLE-COMPONENTS-ABSTRACTIONS.md)
- [Dependency Inversion & Modularity](knowledge/WEB-DEPENDENCY-INVERSION-MODULARITY.md)
- [Error Handling & Resilience Patterns](knowledge/WEB-ERROR-RESILIENCE-PATTERNS.md)
- [Technical Debt & Safe Refactoring](knowledge/WEB-TECHNICAL-DEBT-REFACTORING.md)
- [Architecture Decision Record Template](templates/ARCHITECTURE-DECISION-RECORD.md)
- [Deployment & Infrastructure — Round 11](research/ROUND-11-DEPLOYMENT-INFRASTRUCTURE.md)
- [Hosting Architecture & Provider Selection](knowledge/WEB-HOSTING-ARCHITECTURE.md)
- [Docker & Container Deployment](knowledge/WEB-DOCKER-CONTAINERS.md)
- [CDN, DNS, HTTPS & Cache Strategy](knowledge/WEB-CDN-DNS-TLS.md)
- [Observability, Monitoring & Alerting](knowledge/WEB-OBSERVABILITY-MONITORING.md)
- [Backup, Disaster Recovery & Restore Testing](knowledge/WEB-BACKUP-DR-RECOVERY.md)
- [Deployment, Release Management & Rollback](knowledge/WEB-DEPLOYMENT-RELEASE-ROLLBACK.md)
- [Infrastructure Readiness Checklist](templates/INFRASTRUCTURE-READINESS-CHECKLIST.md)
- [Testing Automation & CI/CD — Round 10](research/ROUND-10-TESTING-AUTOMATION-CICD.md)
- [Web Test Strategy & Test Pyramid](knowledge/WEB-TEST-STRATEGY-TEST-PYRAMID.md)
- [Vitest — Unit & Component Testing](knowledge/WEB-VITEST-UNIT-COMPONENT-TESTING.md)
- [Playwright — Browser E2E & CI](knowledge/WEB-PLAYWRIGHT-E2E-CI.md)
- [GitHub Actions — CI Architecture](knowledge/WEB-GITHUB-ACTIONS-CI-ARCHITECTURE.md)
- [CI Security & Quality Gates](knowledge/WEB-CI-SECURITY-QUALITY-GATES.md)
- [CI Reliability, Artifacts & Cost Control](knowledge/WEB-CI-RELIABILITY-ARTIFACTS-COST.md)
- [Application Security & OWASP — Round 09](research/ROUND-09-APPLICATION-SECURITY-OWASP.md)
- [OWASP Top 10:2025](knowledge/WEB-OWASP-TOP10-2025.md)
- [XSS, CSRF, CSP & Browser Security](knowledge/WEB-XSS-CSRF-CSP-BROWSER-SECURITY.md)
- [SQL Injection & Input Validation](knowledge/WEB-SQL-INJECTION-INPUT-VALIDATION.md)
- [SSRF, IDOR & Access Control](knowledge/WEB-SSRF-ACCESS-CONTROL.md)
- [Secrets & Supply Chain Security](knowledge/WEB-SECRETS-SUPPLY-CHAIN-SECURITY.md)
- [Threat Modeling & Security Testing](knowledge/WEB-SECURITY-TESTING-THREAT-MODELING.md)
- [Authentication Systems & Identity Security — Round 08](research/ROUND-08-AUTHENTICATION-IDENTITY-SECURITY.md)
- [Authentication & Identity Fundamentals](knowledge/WEB-AUTH-IDENTITY-FUNDAMENTALS.md)
- [Server Sessions vs JWT](knowledge/WEB-SESSION-VS-JWT.md)
- [OAuth, OIDC & PKCE](knowledge/WEB-OAUTH-OIDC-PKCE.md)
- [Browser Sessions, Cookies & Storage](knowledge/WEB-BROWSER-SESSION-COOKIES.md)
- [Passkeys, MFA & Account Recovery](knowledge/WEB-PASSKEYS-MFA-RECOVERY.md)
- [Supabase Auth, SSR & Security](knowledge/WEB-SUPABASE-AUTH-SSR-SECURITY.md)
- [Design Identity & Smoothness Standard](standards/DESIGN-IDENTITY-AND-SMOOTHNESS.md)
- [Lando Norris-Inspired Motorsport Experience — Project Case Study](projects/LANDO-NORRIS-INSPIRED-MOTORSPORT-EXPERIENCE.md)
- [Backend, APIs & Database Architecture — Round 07](research/ROUND-07-BACKEND-API-DATABASE-ARCHITECTURE.md)
- [REST API Design](knowledge/WEB-REST-API-DESIGN.md)
- [PostgreSQL Schema Design & Indexing](knowledge/WEB-POSTGRES-SCHEMA-INDEXING.md)
- [Supabase Architecture & Security Boundaries](knowledge/WEB-SUPABASE-ARCHITECTURE.md)
- [Authentication, Authorization & RLS](knowledge/WEB-AUTH-AUTHORIZATION-RLS.md)
- [API Security & Rate Limiting](knowledge/WEB-API-SECURITY-RATE-LIMITING.md)
- [API Caching & Error Handling](knowledge/WEB-API-CACHING-ERRORS.md)
- [Database Migrations & Backend QA](knowledge/WEB-DATABASE-MIGRATIONS-QA.md)
- [Developer Tools Discovery — Round 06: Frontend Architecture & Performance](research/ROUND-06-FRONTEND-ARCHITECTURE-PERFORMANCE.md)
- [Frontend Module Architecture](knowledge/WEB-FRONTEND-MODULE-ARCHITECTURE.md)
- [Native JavaScript Modules vs Framework](knowledge/WEB-NATIVE-JS-VS-FRAMEWORK.md)
- [Frontend State Management](knowledge/WEB-FRONTEND-STATE-MANAGEMENT.md)
- [Vite Build Strategy & Code Splitting](knowledge/WEB-VITE-BUILD-CODE-SPLITTING.md)
- [Core Web Vitals & Performance](knowledge/WEB-CORE-WEB-VITALS-PERFORMANCE.md)
- [Frontend Performance & Architecture QA](knowledge/WEB-FRONTEND-PERFORMANCE-QA.md)
- [Developer Tools Discovery — Round 05: 3D Animation & Physics](research/ROUND-05-3D-ANIMATION-PHYSICS.md)
- [Blender Animation & Rigging](knowledge/WEB-BLENDER-ANIMATION-RIGGING.md)
- [Three.js AnimationMixer](knowledge/WEB-THREEJS-ANIMATION-MIXER.md)
- [GSAP ScrollTrigger for 3D](knowledge/WEB-GSAP-SCROLLTRIGGER-3D.md)
- [Rapier Physics](knowledge/WEB-RAPIER-PHYSICS.md)
- [cannon-es RaycastVehicle](knowledge/WEB-CANNON-ES-VEHICLE.md)
- [Three.js Rendering, Reflections & Motion QA](knowledge/WEB-THREEJS-RENDERING-REFLECTIONS-QA.md)
- [Developer Tools Discovery — Round 04: 3D Modeling & Asset Creation](research/ROUND-04-3D-MODELING-ASSET-CREATION.md)
- [Tripo Studio](knowledge/WEB-TRIPO-STUDIO.md)
- [Meshy](knowledge/WEB-MESHY.md)
- [Sketchfab asset discovery and licensing](knowledge/WEB-SKETCHFAB-ASSET-LIBRARY.md)
- [Poly Haven CC0 assets](knowledge/WEB-POLY-HAVEN.md)
- [Developer Tools Discovery — Round 03: 3D Assets & Optimization](research/ROUND-03-3D-ASSETS-OPTIMIZATION.md)
- [Blender to glTF/GLB pipeline](knowledge/WEB-GLTF-BLENDER-PIPELINE.md)
- [Draco vs Meshopt](knowledge/WEB-DRACO-VS-MESHOPT.md)
- [KTX2 + Basis Universal textures](knowledge/WEB-KTX2-BASIS-TEXTURES.md)
- [glTF Transform](knowledge/WEB-GLTF-TRANSFORM.md)
- [3D Asset QA](knowledge/WEB-3D-ASSET-QA.md)
- [Developer Tools Discovery — Round 01](research/ROUND-01-DEVELOPER-TOOLS.md)
- [Developer Tools Discovery — Round 02: Advanced Frontend & Creative Development](research/ROUND-02-ADVANCED-FRONTEND-CREATIVE.md)
- [Three.js](knowledge/WEB-THREEJS.md)
- [GSAP](knowledge/WEB-GSAP.md)
- [Rive](knowledge/WEB-RIVE.md)
- [Lenis](knowledge/WEB-LENIS.md)
- [React Bits](knowledge/WEB-REACT-BITS.md)
- [React Three Fiber](knowledge/WEB-REACT-THREE-FIBER.md)
- [Archify](knowledge/WEB-ARCHIFY.md)
- [Playwright](knowledge/WEB-PLAYWRIGHT.md)
- [Hoppscotch](knowledge/WEB-HOPPSCOTCH.md)
- [Taxonomy](standards/TAXONOMY.md)
- [Quality gates](standards/QUALITY-GATES.md)
- [Knowledge note template](templates/KNOWLEDGE-NOTE.md)
- [Project case-study template](templates/PROJECT-CASE-STUDY.md)
- [Tool review template](templates/TOOL-REVIEW.md)
- [Research sources and Reddit protocol](research/SOURCES.md)


## AI onboarding
- [AI Agent Onboarding & Context Bridges](research/AI-AGENT-ONBOARDING-AND-CONTEXT-BRIDGES.md) — tool-specific instruction files, platform setup status, evidence, and remaining verification gates.

AI assistants and coding agents should begin with [AGENTS.md](AGENTS.md), then read the [MATUDI AI Collaboration Profile](profiles/MATUDI-AI-COLLABORATION-PROFILE.md). These files define the canonical collaboration context and repository contribution rules.

Tool-specific bridges:
- [GitHub Copilot repository instructions](.github/copilot-instructions.md)
- [Claude Code bridge](CLAUDE.md) — imports `AGENTS.md`
- [Gemini CLI bridge](GEMINI.md) — imports `AGENTS.md`

These files reduce duplication by pointing tools to the canonical rules. They are loaded only by compatible clients when opened in the correct repository/workspace; they do not create automatic cross-platform synchronization. Verify loading inside each tool (for example, Claude `/context`, Gemini `/memory show`, and Copilot's response References).
