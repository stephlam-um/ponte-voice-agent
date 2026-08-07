# Ponte Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task with verification checkpoints.

**Goal:** Build a standalone static Ponte product landing page by copying the Mexus React/Vite/Tailwind foundation and replacing competition-era content with source-verified Ponte product content.

**Architecture:** The app remains a single React page with focused section components and a single factual content module. Visual tokens and shared reveal behavior live in the copied CSS/hooks, while the page composition is controlled by `App.tsx`; no backend, analytics, auth, or forms are added.

**Tech Stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Vitest, React Testing Library, jsdom.

## Global Constraints

- Do not modify the Ponte or MexusAI repositories; all work happens in the standalone Codex workspace.
- Copy the Mexus source structure excluding `node_modules/` and `dist/`.
- Use `https://ponte-8k6h.onrender.com/` as the only primary live-demo CTA.
- Use Ponte README, `frontend/README.md`, `docs/VOICE_AGENT.md`, and `docs/Ponte公共服務平台.md` as the factual source of truth.
- Do not present telephone/IVR, recycling, weather, transport, city-memory, no-internet, or no-app claims as current functionality.
- Keep approved existing Team names, roles, and bios, placed after Vision.
- Keep interactive targets at least 44px, provide visible focus states, semantic labels, and reduced-motion support.
- The deployment output is `dist`; the build command is `npm run build`.

---

### Task 1: Initialize the standalone repository and copied baseline

**Files:**
- Create: `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- Create: `src/main.tsx`, `src/index.css`, `src/hooks/useReveal.ts`, `src/components/SectionHeading.tsx`
- Create: `public/小澳logo.webp`

**Interfaces:**
- Produces the React/Vite/Tailwind runtime and shared visual primitives used by all later tasks.

- [ ] Copy the listed baseline files from `E:\Steph's repos\MexusAI\mexus-site`, excluding `node_modules` and `dist`; set the package name to `ponte-landing-page`.
- [ ] Add the copied mascot asset under `public/` and confirm its dimensions before using it in layout.
- [ ] Run `npm install` in the standalone workspace.
- [ ] Run `npm run build` and confirm the untouched copied baseline exits with code 0.
- [ ] Commit the baseline as `chore: initialize Ponte landing-page baseline`.

### Task 2: Add the factual Ponte content model and source ledger

**Files:**
- Create: `src/content/ponte.ts`
- Create: `docs/landing-content-sources.md`

**Interfaces:**
- `LIVE_DEMO_URL: string`
- `Journey = { title: string; description: string; prompt: string; kind: 'read' | 'write' }`
- `JOURNEYS: Journey[]` with exactly the four requested records.

- [ ] Add the exact `LIVE_DEMO_URL`, `Journey` type, and four `JOURNEYS` values from the approved requirements.
- [ ] Write a source ledger with rows for the hero promise, browser voice/text input, each journey, workflow, trust points, architecture, mock-data boundary, vision, and team content; identify source file and status (`implemented`, `planned`, or `out of scope`).
- [ ] Mark unsupported Mexus-era concepts explicitly out of scope so future edits have a guardrail.
- [ ] Commit as `feat: add source-verified Ponte content model`.

### Task 3: Recompose the page shell and navigation

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/Nav.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `index.html`

**Interfaces:**
- `App` renders `Nav`, the ordered main sections, and `Footer`.
- `Nav` exposes the five requested in-page anchors and an accessible mobile menu.
- `Hero` exposes a link named `/立即體驗/i` pointing to `LIVE_DEMO_URL`.

- [ ] Replace competition-first App ordering with `Hero`, `Problem`, `DemoJourneys`, `HowItWorks`, `TrustAndSafety`, `Architecture`, `Vision`, `Team`.
- [ ] Update navigation labels and logo copy to Ponte; add skip link, `aria-expanded`, `aria-controls`, Escape handling, and close-on-link behavior for the mobile menu.
- [ ] Rewrite Hero around `聆澳 Ponte`, the exact promise `讓長者以自然語言，安心辦理公共服務。`, browser voice/text input, external Render CTA with `target="_blank"` and `rel="noreferrer"`, and `#services` secondary CTA.
- [ ] Replace emoji icons in changed UI with inline SVG icons and give the mascot explicit `width`/`height` plus meaningful alt text.
- [ ] Update title, description, Open Graph metadata, canonical social image path, and language metadata in `index.html`.
- [ ] Update Footer with live-demo link, mock-data disclaimer, and copyright.

### Task 4: Build the factual product sections

**Files:**
- Create: `src/components/Problem.tsx`
- Create: `src/components/DemoJourneys.tsx`
- Create: `src/components/HowItWorks.tsx`
- Create: `src/components/TrustAndSafety.tsx`
- Create: `src/components/Architecture.tsx`
- Create: `src/components/Vision.tsx`
- Modify or remove imports for: `src/components/Project.tsx`, `src/components/PainPoints.tsx`, `src/components/Highlights.tsx`, `src/components/Goals.tsx`
- Modify: `src/components/Team.tsx`

**Interfaces:**
- `DemoJourneys` maps `JOURNEYS` to exactly four semantic `article` cards, showing prompt and read-only/confirmation-required status.
- Each new section is a default React component with no backend dependency.

- [ ] Create Problem with the accessibility-gap message and no unverified statistics.
- [ ] Create DemoJourneys with four cards only; distinguish `read` from `write` with text and non-color cues.
- [ ] Create HowItWorks with four steps: input, task creation, controlled MCP workflow, result/confirmation.
- [ ] Create TrustAndSafety with explicit confirmation, workflow control boundary, recoverable errors, and mock-only data warning.
- [ ] Create Architecture as semantic responsive flow: Browser interface → Middleware → MCP tool registry → Mock medical / one-account / social-welfare services.
- [ ] Create Vision around extending controlled MCP integrations through community pilots, clearly labeling future direction as planned.
- [ ] Keep the approved Team content and move it after Vision; remove competition-first presentation cues where they conflict with Ponte positioning.
- [ ] Ensure every section has a logical heading hierarchy and `scroll-mt` offset for the sticky nav.
- [ ] Commit as `feat: build product-first landing-page sections`.

### Task 5: Apply accessibility and responsive polish

**Files:**
- Modify: `src/index.css`
- Modify: all changed interactive components under `src/components/`

**Interfaces:**
- Shared styles provide semantic tokens, focus-visible rings, reduced-motion behavior, and stable layout reservations.

- [ ] Preserve blue/cream/warm-orange tokens and Noto typefaces while adding semantic aliases where useful.
- [ ] Add visible skip-link styling and consistent `:focus-visible` treatment for links and buttons.
- [ ] Guarantee 44px minimum height/width for buttons, menu controls, and primary links.
- [ ] Disable reveal, float, ring, and hover motion under reduced-motion preferences; keep all content visible without animation.
- [ ] Add image dimensions/aspect-ratio and prevent horizontal overflow at 375px.
- [ ] Check hover/pressed states for 150–300ms transitions without layout-shifting transforms.
- [ ] Commit as `feat: add accessible navigation and responsive polish`.

### Task 6: Add tests and run deployment verification

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`
- Create: `src/components/Hero.test.tsx`
- Create: `src/components/DemoJourneys.test.tsx`

**Interfaces:**
- `npm test` runs Vitest in jsdom with React Testing Library setup.

- [ ] Add Vitest, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, and required type packages.
- [ ] Add the exact primary CTA test against `https://ponte-8k6h.onrender.com/`.
- [ ] Add the exact four-article test and assertions excluding recycling, city-memory, and weather copy.
- [ ] Run `npm test` and confirm zero failures.
- [ ] Run `npm run build` and confirm exit code 0 with `dist` output.
- [ ] Search source and built output for unsupported claims, old Mexus brand copy, and emoji UI icons; resolve any matches that are not intentionally documented as out of scope.
- [ ] Inspect the final git diff and commit as `test: verify landing-page claims and live-demo CTA`.
