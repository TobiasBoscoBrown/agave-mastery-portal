# Agave Mastery — Gated Program Portal

An interactive, client-ready prototype of a **gated digital program** for an agave spirits
consultant with 17+ years of expertise. Built for **MexDirect** (licensed importer & distributor
of premium tequila, mezcal, raicilla & sotol) as an application sample by **Tobias**.

Every flow is real and navigable, backed by mock data. No real payments are processed and no
data is collected or submitted anywhere.

## What's inside

| Flow | Route | Notes |
| --- | --- | --- |
| **Marketing landing page** | `/` | Hero, the 17-year story, what's inside, social proof, and the full 3-tier offer ladder. |
| **3-tier offer ladder** | `/#pricing` | Self-Serve ($1,500), Done-With-You ($50k), Done-For-You ($200k). |
| **Checkout flow** | `/checkout` | Multi-step mock checkout for the $1,500 program. Demo card field (`4242…`), no real payment. Completing it signs you in and routes to the portal. |
| **Member login** | `/login` | Mock auth gate — any email + password logs in. |
| **Member dashboard** | `/app` | Welcome, progress %, "continue where you left off", module progress. (Gated) |
| **Curriculum** | `/app/curriculum` | 5 modules · 17 lessons with locked / unlocked / completed states. (Gated) |
| **Lesson player** | `/app/lesson/:id` | Video poster, lesson notes, "mark complete" that updates progress. (Gated) |
| **Resources** | `/app/resources` | Downloadable member resources (mock). (Gated) |
| **Application flow** | `/apply` | Multi-step qualifying form for the $50k / $200k tiers, tier-aware summary + confirmation. |
| **Admin dashboard** | `/admin` | Members table, applications inbox, revenue snapshot (SVG chart), and a content manager with publish toggles. |

A discreet top-nav exposes **Admin** and **Member portal** links so a reviewer can explore every
flow. A persistent **DEMO** badge marks this as an interactive prototype with mock data.

## Stack

- **React + TypeScript** (Vite)
- **react-router-dom** for navigation; `/app/*` routes are gated behind mock auth (redirect to `/login`)
- **Tailwind CSS v3** for styling
- Auth & progress persisted in **React state** (intentionally not localStorage)
- Inline SVG for all icons, the logo, and the admin revenue chart — no icon or chart dependencies

## Run locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Design

Refined, editorial agave-spirits aesthetic: deep agave green / charcoal base, warm terracotta and
amber/gold accents, bone/cream surfaces, subtle grain, a Fraunces serif display paired with Inter,
generous whitespace, soft shadows, rounded cards, and tasteful micro-interactions. Responsive and
built with accessible contrast in mind.

---

_Built for MexDirect as an application sample by Tobias._
