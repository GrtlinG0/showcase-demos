# Portfolio Integration Guide

This file documents how to connect the showcase demos to the main Portfolio project
located at `../Portfolio`.

---

## Option 1: Direct Links (Development)

Add links in your Portfolio project pointing to the running dev servers:

| Demo | URL | Description |
|------|-----|-------------|
| Showcase Hub | http://localhost:3000 | Case study overview page |
| Ember & Oak | http://localhost:3001 | Restaurant demo |
| Harrington & Associates | http://localhost:3002 | Accounting firm demo |
| Ironclad Construction | http://localhost:3003 | Construction company demo |

### Starting all demos simultaneously

```bash
# From test-webs/
npm run dev:restaurant &    # port 3001
npm run dev:accounting &    # port 3002
npm run dev:construction &  # port 3003
npm run dev:showcase        # port 3000
```

---

## Option 2: Static Export (Production)

Each Next.js project can be exported as a static site for hosting on any CDN:

```bash
# In each project directory:
cd restaurant-demo && next build && next export
cd accounting-demo && next build && next export
cd construction-demo && next build && next export
cd showcase && next build && next export
```

The output will be in the `out/` directory of each project.

---

## Option 3: Vercel Deployment (Recommended for Portfolio)

1. Create a new Vercel project for each demo
2. Set root directory to each project (e.g., `test-webs/restaurant-demo`)
3. Deploy with default Next.js settings
4. Update links in your Portfolio and in `showcase/src/app/page.tsx`

Suggested Vercel project names:
- `portfolio-showcase-restaurant` → `restaurant-demo.vercel.app`
- `portfolio-showcase-accounting` → `accounting-demo.vercel.app`
- `portfolio-showcase-construction` → `construction-demo.vercel.app`
- `portfolio-showcase-hub` → `showcase.vercel.app`

---

## Adding to Your Portfolio Site

In your Portfolio project, add a "Client Work Samples" or "Demo Projects" section:

```tsx
// Example component for Portfolio
const showcaseProjects = [
  {
    name: "Ember & Oak",
    category: "Restaurant · Emotional Design",
    url: "https://your-restaurant-demo.vercel.app",
    color: "#C84B31",
  },
  {
    name: "Harrington & Associates",
    category: "Accounting Firm · Trust & Authority",
    url: "https://your-accounting-demo.vercel.app",
    color: "#C5A028",
  },
  {
    name: "Ironclad Construction",
    category: "General Contractor · Project Showcase",
    url: "https://your-construction-demo.vercel.app",
    color: "#F5A623",
  },
]
```

Or simply link to the showcase hub:
```tsx
<a href="https://your-showcase-hub.vercel.app">
  View Client Project Demos →
</a>
```

---

## Tech Stack Consistency with Portfolio

The Portfolio project uses:
- Next.js 16+ (App Router)
- React 19
- Tailwind CSS v4
- TypeScript 5

All three showcase demos use the same stack, ensuring consistent developer experience
and easy code sharing if needed in the future.
