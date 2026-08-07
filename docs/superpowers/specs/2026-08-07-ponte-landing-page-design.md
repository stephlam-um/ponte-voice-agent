# Ponte Landing Page Design

## Goal

Create a static, product-first Ponte overview site in this standalone Codex workspace. The page will reuse the Mexus React/Vite/Tailwind foundation as copied source, but Ponte repository documentation is the factual source of truth for all product claims. The MexusAI and Ponte repositories remain unchanged.

## Experience

The landing page opens with a clear promise for older adults, a browser voice/text explanation, and one primary live-demo CTA. The page then moves from the accessibility gap to the four currently available mock journeys, the controlled workflow, safety guarantees, architecture, credible near-term vision, and the approved existing team. Navigation stays sticky and keyboard accessible, with a compact mobile menu.

## Visual and interaction direction

- Preserve the Mexus blue, cream, and warm-orange token system, Noto Sans TC / Noto Serif TC, mascot, bridge curves, and spacious section rhythm.
- Apply the UI/UX Pro Max guidance for high-contrast navy/blue hierarchy, generous spacing, 44px touch targets, visible focus rings, consistent inline SVG icons, no emoji UI icons, and subtle motion only.
- Use a single primary CTA: the external Render live demo. The secondary CTA scrolls to the implemented journeys.
- Keep reveal, mascot float, and sound-wave rings disabled under `prefers-reduced-motion: reduce`.
- Use semantic headings, landmark regions, `aria-expanded`/`aria-controls` for mobile navigation, and an explicit skip link.

## Component and data boundaries

`src/content/ponte.ts` owns the live-demo URL and the four supported journey records. `App.tsx` owns page order only. Each major section owns its layout and presentation; `SectionHeading` and `useReveal` remain shared primitives. `Team.tsx` is retained with the approved existing names, roles, and bios, positioned after Vision.

## Factual boundaries

The page may claim browser voice or text input, controlled workflows, fixed MCP tools, explicit confirmation for mutations, recoverable task errors, receipts, and mock-only data because the Ponte README, frontend README, voice-agent documentation, and public-service platform document describe them. It must not claim telephone/IVR access, no-internet/no-app access, recycling, weather, transport, city-memory features, or unimplemented integrations as live. Numerical statistics are omitted unless re-verified from a Ponte source.

## Verification

The project will have Vitest, React Testing Library, and jsdom tests for the live-demo CTA and exact four-journey scope. Verification includes `npm run build`, `npm test`, static unsupported-claim checks, and responsive/accessibility review at 375px, 768px, 1024px, and 1440px.
