# 澳樞 Mexus · 聆澳 Ponte

> **Making technology accessible to every senior.**

[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

![Ponte landing page](./public/ponte-background.png)

> A visual preview of the Ponte product experience and Macau-inspired design system.

Try the live demo: [ponte-8k6h.onrender.com](https://ponte-8k6h.onrender.com/)

Explore the implementation: [Ponte landing page](https://github.com/ProjectMexus/ponte-intro) · [Ponte Voice Agent demo](https://github.com/ProjectMexus/Ponte-Voice-Agent)

The official team site for **澳樞 Mexus**, featuring **聆澳 Ponte (Universal Digital Assistant)**—a voice-first AI public service platform designed to help seniors access information, make appointments, complete everyday tasks, and get assistance through a simple phone call in Cantonese.

**Focus:** Digital accessibility and public services for seniors in Macau, developed for the **Social Innovation** track.

---

## What This Project Includes

* **Hero** — Team identity, positioning, tagline, and Ponte 3D mascot
* **Team** — Profiles and roles across product, engineering, business, and operations
* **Ponte** — Product overview, core use cases, and Cantonese voice interaction flow
* **Problem** — Data and references on Macau's digital divide
* **Innovation** — UX, technology, and service model, including the MCP-based tool layer
* **Vision** — Competition goals and long-term product direction

## Tech Stack

* **React 19** + **TypeScript** (strict mode)
* **Vite 6**
* **Tailwind CSS v4**
* **Noto Serif TC** / **Noto Sans TC**
* Custom `useReveal` hook powered by `IntersectionObserver`
* CSS transitions only — no animation library

The visual system combines **Portuguese tile-inspired blue**, warm orange, and cream tones to reflect Macau's cultural context.

## Getting Started

```bash
npm install
npm run dev      # Start local development server
npm run build    # Type-check and production build
npm run preview  # Preview the production build
```

Local development runs at `http://localhost:5173`.

## Deployment

The site is optimized for **Vercel**.

Import the repository into Vercel and use the default Vite configuration:

* **Build Command:** `npm run build`
* **Output Directory:** `dist`

No additional configuration is required.

## Team

### 澳樞 Mexus

| Name        | Role                   | Background                                                                    |
| ----------- | ---------------------- | ----------------------------------------------------------------------------- |
| **Stephen** | Founder & Product Lead | Computer Science, University of Macau; 2nd Place, Oracle × UMich AI Hackathon |
| **Bill**    | CTO                    | M.S. in Computer Science, Tsinghua University; Voice AI & MCP architecture    |
| **Harry**   | Business & Strategy    | International Finance & Trade, Beijing Institute of Technology                |
| **興治**      | CMO & User Operations  | Communication Studies, University of Macau; Cantonese & community operations  |

## License

MIT © 澳樞 Mexus Team
