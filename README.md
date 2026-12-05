# BELVO Digital

**Belvo Digital** is the full-stack web platform powering [belvo.buzz](https://belvo.buzz) — the public-facing website and internal tooling for Belvo Ventures Group, a full-service digital marketing and creative agency based in Goregaon, Mumbai.

The platform covers the public marketing site, a Markdown-driven blog and resources hub, a client project portal, an intern onboarding portal, and an admin dashboard for team management.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Blog System](#blog-system)
- [SEO](#seo)
- [Admin / Intern / Client Areas](#admin--intern--client-areas)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Adding a New Blog Post](#adding-a-new-blog-post)
- [Adding Images and Assets](#adding-images-and-assets)
- [Development Guidelines](#development-guidelines)
- [Git Workflow](#git-workflow)
- [Troubleshooting](#troubleshooting)
- [Security Notes](#security-notes)
- [Deployment Checklist](#deployment-checklist)
- [License](#license)

---

## Overview

The Belvo platform is a React single-page application (SPA) built with Vite. It runs against a lightweight Express API server that handles authentication, team data, and email dispatch via MongoDB Atlas.

There are three distinct user-facing areas:

| Area | Purpose |
|------|---------|
| **Public website** | Marketing, services, blog, events, works, careers, team, about |
| **Client portal** (`/client`) | Project tracking, milestones, documents, payments, meetings, chat |
| **Intern portal** (`/intern`) | Onboarding checklist, offer letter/ID card requests, NDA submission |
| **Admin dashboard** (`/admin`) | Team member CRUD, department management |

---

## Key Features

### Public Website
- **Home** — animated hero, services overview, portfolio highlights, testimonials, upcoming events, integrations section, book-a-call CTA
- **Services** — full catalogue of agency services grouped into four pillars (Growth & Performance, Creative Studio & Visuals, Brand Strategy & PR, Digital Products & Engineering)
- **Works / Portfolio** — case studies and portfolio pieces
- **Blog / Resources** — Markdown-driven articles, newsletters, and case study PDFs browseable in one unified Resources hub
- **Events** — event listings with individual registration pages
- **Careers** — open positions page
- **About / Team** — team section driven by live MongoDB data with photo support
- **Tools** — catalogue of Belvo-built or recommended tools with a registration form
- **Partners** — partner directory page
- **Team Story** — long-form team narrative page
- **Notes & PDFs** — downloadable resources
- **LMS / Videos** — learning content pages
- **ChatBot** — built-in AI-style chat widget with keyword-matched responses (`chatbot-knowledge.ts`)

### Client Portal (`/client`)
Authenticated project-management portal with the following sections:
- Dashboard, Projects, Milestones, Verification, Timeline, Meetings, Payments, Documents, Chat, Change Requests, Reports, Settings

### Intern Portal (`/intern`)
Onboarding flow for new interns including:
- OTP email login and username/password login
- Interactive onboarding checklist (LMS, offer letter, ID card, NDA, social media)
- Offer letter request form (submitted to HR via email)
- ID card request form with photo upload
- NDA PDF upload
- Team member view and management (interns with the correct credentials can add/edit/remove team entries)

### Admin Dashboard (`/admin`)
- JWT-authenticated admin login
- Full CRUD for team members: add, edit, delete, photo upload
- Department/team management (create, rename, reorder, delete)
- Member sort order control

---

## Tech Stack

### Frontend

| Technology | Role |
|-----------|------|
| React 19 | UI framework |
| TypeScript 5 | Language |
| Vite 7 | Build tool and dev server |
| Tailwind CSS 4 | Utility-first styling |
| `@tailwindcss/vite` | Tailwind Vite integration |
| Framer Motion | Page transitions and scroll animations |
| Three.js | WebGL water shader used in the loading screen and select backgrounds |
| Wouter | Client-side routing (lightweight React Router alternative) |
| TanStack React Query | Server state and data fetching |
| Radix UI | Accessible headless UI primitives (accordion, dialog, dropdown, etc.) |
| Lucide React | Icon set |
| React Icons | Additional icon set |
| React Hook Form + Zod | Forms and validation |
| Recharts | Chart components (used in portal dashboards) |
| Embla Carousel | Carousel/slider component |
| `react-day-picker` | Date picker |
| `date-fns` | Date formatting utilities |
| `next-themes` | Theme context (currently locked to `midnight` dark theme) |
| `sonner` | Toast notifications |
| `cmdk` | Command palette component |
| `input-otp` | OTP input component |
| `vaul` | Drawer component |
| `react-resizable-panels` | Resizable panel layouts |
| `class-variance-authority` + `clsx` + `tailwind-merge` | Conditional class composition |

### Backend / Server

| Technology | Role |
|-----------|------|
| Node.js (ESM) | Runtime |
| Express 4 | HTTP server |
| MongoDB (via `mongodb` driver) | Database — team members, departments |
| Mongoose / Prisma | Prisma is referenced in client portal server actions; not used by the main Express server |
| `bcryptjs` | Password hashing |
| `jsonwebtoken` | JWT issuance and verification |
| `express-rate-limit` | Rate limiting on auth and OTP endpoints |
| `helmet` | HTTP security headers |
| `cors` | Cross-origin request handling |
| `multer` | Multipart file upload (member photos) |
| `nodemailer` | Transactional email (OTP, offer letters, ID card requests, NDA submissions) |
| `dotenv` | Environment variable loading |

### Infrastructure

| Technology | Role |
|-----------|------|
| Vercel | Frontend hosting and SPA routing |
| Vercel Serverless Functions | `api/` directory serves as the production API (mirrors `server/`) |
| MongoDB Atlas | Cloud database for team data |
| GitHub | Source control and CI trigger |

---

## Project Structure

```
Belvo-master/
├── api/                        # Vercel Serverless Function (production API)
│   ├── index.js                # Catch-all Express handler deployed as a serverless function
│   ├── ask.js                  # AI/chat endpoint
│   ├── register.js             # Tool registration endpoint
│   └── [...catchAll].js        # Wildcard route fallback
│
├── server/                     # Local Express server (used in development)
│   ├── index.js                # Express app entry point
│   ├── db.js                   # MongoDB Atlas connection and helpers
│   ├── middleware/
│   │   └── auth.js             # JWT authentication + rate limiter middleware
│   ├── data/
│   │   └── tools.js            # Static tools catalogue data
│   ├── .env.example            # Environment variable template
│   └── package.json
│
├── src/
│   ├── App.tsx                 # Root router — all routes defined here
│   ├── main.tsx                # React entry point
│   │
│   ├── app/                    # Client and admin portal pages (Next.js-style structure)
│   │   ├── client/             # Client portal pages (dashboard, projects, payments, etc.)
│   │   │   ├── layout.tsx      # Shared sidebar + nav layout for /client/*
│   │   │   └── [section]/page.tsx
│   │   ├── admin/              # Admin portal pages (dashboard, timeline, payments, etc.)
│   │   │   ├── layout.tsx
│   │   │   └── [section]/page.tsx
│   │   └── api/                # API route handlers (auth, health) used by the portal
│   │
│   ├── pages/                  # Top-level SPA pages
│   │   ├── Home.tsx
│   │   ├── Blogs.tsx           # Resources/blog listing page
│   │   ├── BlogArticle.tsx     # Individual blog article renderer
│   │   ├── Services.tsx
│   │   ├── Careers.tsx
│   │   ├── Events.tsx
│   │   ├── EventRegistration.tsx
│   │   ├── works.tsx
│   │   ├── Tools.tsx
│   │   ├── ToolRegister.tsx
│   │   ├── Partners.tsx
│   │   ├── TeamStoryPage.tsx
│   │   ├── NotesPDFs.tsx
│   │   ├── LLMs.tsx
│   │   ├── Videos.tsx
│   │   ├── ComingSoon.tsx
│   │   ├── not-found.tsx
│   │   ├── admin/
│   │   │   ├── Login.tsx       # Admin login page
│   │   │   └── Dashboard.tsx   # Admin team management dashboard
│   │   ├── intern/
│   │   │   ├── Login.tsx       # Intern login (OTP + password)
│   │   │   ├── Dashboard.tsx   # Intern team manager view
│   │   │   └── Checklist.tsx   # Intern onboarding checklist
│   │   └── client/
│   │       └── ClientComingSoon.tsx
│   │
│   ├── sections/               # Reusable page sections (used across pages)
│   │   ├── About.tsx
│   │   ├── Footer.tsx
│   │   ├── BookACall.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── TeamSection.tsx
│   │   ├── Works.tsx
│   │   ├── PortfolioSection.tsx
│   │   ├── Testimonials.tsx
│   │   ├── ExploreSection.tsx
│   │   ├── IntegrationsSection.tsx
│   │   ├── UpcomingEvents.tsx
│   │   ├── FAQ.tsx
│   │   ├── TeamStory.tsx
│   │   └── ToolsPricing.tsx
│   │
│   ├── components/             # Shared UI components
│   │   ├── SEO.tsx             # SEO metadata manager (title, description, OG, canonical)
│   │   ├── Navbar.tsx
│   │   ├── Footer (via sections)
│   │   ├── ChatBot.tsx         # Built-in chat widget
│   │   ├── LoadingScreen.tsx   # Animated splash screen (uses Three.js)
│   │   ├── CursorFollower.tsx  # Custom cursor
│   │   ├── GrainOverlay.tsx    # Film-grain visual overlay
│   │   ├── ScrollToTop.tsx
│   │   ├── AnimatedSection.tsx
│   │   ├── ServiceDialog.tsx
│   │   └── ui/                 # Radix UI + shadcn/ui primitives
│   │
│   ├── content/                # Static content data
│   │   ├── blogs.ts            # Blog parser — reads all *.md files via import.meta.glob
│   │   ├── blogs/              # Individual blog post Markdown files
│   │   │   └── *.md
│   │   ├── case-studies.ts     # Case study metadata array
│   │   └── services.ts         # Services catalogue data
│   │
│   ├── lib/                    # Utility and API modules
│   │   ├── admin-api.ts        # Admin REST API client (team CRUD)
│   │   ├── intern-auth.ts      # Intern auth (JWT + localStorage + offline fallback)
│   │   ├── auth.ts             # Portal auth (session-based, used by client/admin portal)
│   │   ├── team-store.ts       # Reactive team data store with MongoDB sync
│   │   ├── events.ts           # Events data
│   │   ├── chatbot-knowledge.ts # ChatBot intent/keyword response map
│   │   ├── supabase-storage.ts # File upload abstraction (wraps Express /uploads)
│   │   ├── prisma.ts           # Prisma client singleton (used by client portal actions)
│   │   ├── utils.ts            # General utilities (cn class helper, etc.)
│   │   ├── smoothScroll.ts
│   │   ├── animations.ts
│   │   └── ...
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── use-mobile.tsx      # Breakpoint detection
│   │   ├── use-toast.ts        # Toast hook
│   │   ├── useMousePosition.ts
│   │   └── useVoiceAssistant.ts
│   │
│   ├── contexts/
│   │   └── ThemeContext.tsx    # Theme provider (currently fixed to "midnight" dark mode)
│   │
│   ├── shaders/
│   │   └── waterBackgroundShader.ts  # Three.js GLSL shader for animated backgrounds
│   │
│   ├── types/
│   │   └── web-speech.d.ts     # Type declarations for Web Speech API
│   │
│   └── collectives/            # Team member portrait images (JPEG/PNG, imported at build time)
│
├── public/                     # Static assets (copied verbatim to dist/)
│   ├── blog-covers/            # Blog post cover images (JPG, PNG, SVG)
│   ├── newsletter-covers/      # Newsletter cover images
│   ├── case-studies/           # Case study PDFs and cover images
│   ├── notes/                  # Downloadable notes/PDFs
│   ├── videos/                 # Video assets
│   ├── company_logos/          # Partner/client logos
│   ├── PortfoilioLogos/        # Portfolio logos
│   ├── ServicesImages/         # Services section images
│   ├── OfficeImages/           # Office/team photos
│   ├── opengraph.jpg           # Default Open Graph image
│   ├── robots.txt              # Search crawler rules
│   └── sitemap.xml             # XML sitemap (manually maintained)
│
├── index.html                  # HTML entry point (SPA shell)
├── vite.config.ts              # Primary Vite config (dev server + proxy)
├── vite.standalone.config.ts   # Alternate Vite config (no proxy, for standalone builds)
├── tsconfig.json               # TypeScript compiler config
├── components.json             # shadcn/ui component registry config
├── vercel.json                 # Vercel deployment config
└── package.json
```

---

## Blog System

Blog posts are static Markdown files. There is no CMS or database involved. All posts live in `src/content/blogs/` and are picked up automatically at build time via Vite's `import.meta.glob`.

### How it works

1. `src/content/blogs.ts` uses `import.meta.glob("./blogs/*.md", { eager: true, query: "?raw" })` to import every `.md` file as a raw string.
2. Each file is parsed — frontmatter is extracted, and posts with `published: false` or any missing required field are silently excluded.
3. The resulting `blogPosts` array is sorted newest-first by `date` and exported for use in `Blogs.tsx` (listing) and `BlogArticle.tsx` (single article).
4. Routing: `App.tsx` maps `/blogs/:slug` → `<BlogArticle slug={slug} />`. The slug is the filename without `.md`. **No route registration is needed** — adding a file is enough.

### Frontmatter format

Every blog post must start with this YAML block:

```markdown
---
title: "Post Title (use quotes if the title contains a colon)"
date: 2026-12-05
category: "Agency Life"
excerpt: "One to two sentence summary. Used as both the card preview and meta description."
thumbnail: /blog-covers/your-cover-image.jpg
published: true
---

Article body starts here...
```

#### Required fields

| Field | Description |
|-------|-------------|
| `title` | Full article title |
| `date` | ISO date `YYYY-MM-DD` — used for sort order |
| `category` | Must be one of the values in `BLOG_CATEGORIES` for filters to work |
| `excerpt` | Short summary — doubles as the SEO meta description |
| `thumbnail` | Path relative to `/public/` — e.g. `/blog-covers/my-image.jpg` |
| `published` | `true` to publish; `false` or absent to keep the post hidden |

#### Optional field

| Field | Description |
|-------|-------------|
| `pdfPath` | Path to a downloadable PDF in `/public/` — e.g. `/my-article.pdf` |

### Valid categories

```
Marketing | Branding | Tech | Agency Life | Case Studies | Startup Playbook | Web Development | SEO
```

### Slug generation

The slug is the **filename** (without `.md`). The file `src/content/blogs/my-new-post.md` becomes the route `/blogs/my-new-post`. Use lowercase kebab-case filenames.

### Markdown renderer limitations

The custom renderer in `BlogArticle.tsx` and `Blogs.tsx` supports:
- `# H1` through `###### H6` headings
- Bullet lists (`- item`)
- Paragraphs

It does **not** support:
- `[link text](url)` — markdown links are not rendered as `<a>` tags
- `**bold**` — rendered as literal asterisks in paragraphs (avoid in body prose)
- `_italic_`, tables, blockquotes, inline code, fenced code blocks

For internal Belvo references, mention the brand name in plain text as the existing articles do.

### Draft posts

Set `published: false` in frontmatter to hide a post from all listings and routes without deleting the file.

---

## SEO

SEO is handled by the `SEO` component (`src/components/SEO.tsx`), which uses `useEffect` to imperatively set `<head>` tags on every route change.

### What it sets

| Tag | Source |
|-----|--------|
| `<title>` | `"{title} — Belvo"` |
| `<meta name="description">` | `description` prop (defaults to site-level description) |
| `<meta property="og:title">` | Same as `<title>` |
| `<meta property="og:description">` | Same as description |
| `<meta property="og:image">` | `ogImage` prop, prefixed with `https://belvo.buzz` |
| `<meta property="og:type">` | `ogType` prop — `"website"` or `"article"` |
| `<meta property="og:url">` | `https://belvo.buzz` + `path` prop |
| `<link rel="canonical">` | Same as `og:url` |
| Twitter Card equivalents | Mirrors OG tags |

### Blog article SEO

`BlogArticle.tsx` calls `<SEO>` with:
- `title` = `post.title`
- `description` = `post.excerpt` (the frontmatter `excerpt` field)
- `ogImage` = `post.thumbnail`
- `ogType` = `"article"`
- `path` = `/blogs/${post.slug}`

The `excerpt` field therefore serves as both the card preview text and the meta description — keep it between 120–160 characters.

### Sitemap

`public/sitemap.xml` is maintained **manually**. Add a `<url>` entry for every new page or blog post that should be indexed.

```xml
<url><loc>https://belvo.agency/blogs/my-new-post</loc><priority>0.8</priority></url>
```

### Robots

`public/robots.txt` currently allows all crawlers on all paths:

```
User-agent: *
Allow: /
```

---

## Admin / Intern / Client Areas

### Admin Dashboard — `/admin`

| Route | Purpose |
|-------|---------|
| `/admin/login` | Username + password login (credentials in `server/.env`) |
| `/admin` | Redirects to dashboard if authenticated, otherwise to login |

The dashboard provides full CRUD for team members (name, role, department, photo, sort order) and department management. Data is stored in MongoDB Atlas. Authentication uses JWT stored in `localStorage`.

> Do not embed or commit admin credentials anywhere in the codebase.

### Intern Portal — `/intern`

| Route | Purpose |
|-------|---------|
| `/intern/login` | OTP email login or username/password login |
| `/intern` / `/intern/*` | Intern dashboard (redirects to login if unauthenticated) |

The intern dashboard has two tabs:
- **Team Manager** — same visual layout as the public team section, with add/edit/delete controls for team members
- **Onboarding Checklist** — step-by-step checklist covering LMS, offer letter, ID card, NDA, and social media follows

Checklist state is persisted in `localStorage` and optionally synced to the backend when available. The portal has an offline fallback: when the Express server is unreachable, authentication and checklist state fall back to local-only operation.

### Client Portal — `/client`

| Route | Purpose |
|-------|---------|
| `/client/login` | Email + password login |
| `/client/dashboard` | Project overview |
| `/client/projects` | Active projects list |
| `/client/milestones` | Project milestones |
| `/client/verification` | Deliverable sign-off |
| `/client/timeline` | Project timeline |
| `/client/meetings` | Meeting schedule |
| `/client/payments` | Payment history and status |
| `/client/documents` | File repository |
| `/client/chat` | Messaging |
| `/client/changes` | Change request tracking |
| `/client/reports` | Project reports |
| `/client/settings` | Account settings |

The client portal uses session-based auth with Prisma for data access. It is built with the same Wouter SPA router but uses a Next.js-style file layout under `src/app/client/`.

---

## Local Development

### Prerequisites

- Node.js **v18+** (project tested on v22)
- npm **v9+**

### Installation

The frontend and backend have separate `package.json` files and must be installed independently.

```bash
# 1. Install frontend dependencies (project root)
npm install

# 2. Install backend dependencies
cd server
npm install
cd ..
```

### Environment variables

The Express server requires a `.env` file in the `server/` directory. Copy the example and fill in the values:

```bash
cp server/.env.example server/.env
```

See [Environment Variables](#environment-variables) for what each variable does.

### Running locally

Start both servers in separate terminals:

**Terminal 1 — Express API server** (port 3001)
```bash
cd server
npm run dev
```

**Terminal 2 — Vite dev server** (port 5173)
```bash
npm run dev
```

The Vite dev server proxies `/api/*` and `/admin/*` requests to `http://localhost:3001`, so the frontend and API work together from `http://localhost:5173`.

### Build

```bash
npm run build
```

Output is written to `dist/`. Check for TypeScript errors — a failed build will not emit any output.

### Preview production build locally

```bash
npm run preview
```

Serves the `dist/` output on port 5173.

---

## Environment Variables

### Frontend (Vite)

Prefix frontend variables with `VITE_` so Vite exposes them to the browser bundle. They are accessed via `import.meta.env.VITE_*`.

| Variable | Required | Purpose |
|----------|----------|---------|
| `VITE_API_URL` | No | Base URL for API calls. Defaults to `""` (same origin). Set to `http://localhost:3001` for local dev if the proxy is not running. |

### Server (`server/.env`)

These are only read by the Express server and must never be committed or exposed to the browser.

| Variable | Required | Purpose |
|----------|----------|---------|
| `PORT` | No | Port the Express server listens on. Defaults to `3001`. |
| `JWT_SECRET` | **Yes** | Secret key for signing and verifying JWTs. Use a long random string in production. |
| `ADMIN_USERNAME` | **Yes** | Admin dashboard login username. |
| `ADMIN_PASSWORD` | **Yes** | Admin dashboard login password. |
| `INTERN_USERNAME` | No | Intern portal username. Defaults to `belvo.internportal`. |
| `INTERN_PASSWORD` | No | Intern portal password. |
| `ALLOWED_INTERN_EMAIL` | No | Email address allowed to receive OTP for intern login. |
| `MONGODB_URI` | No | MongoDB Atlas connection string. Falls back to a built-in URI if not set. |
| `MONGODB_DB` | No | MongoDB database name. Defaults to `"belvo"`. |
| `SMTP_USER` | No | Gmail address used to send OTP and HR notification emails. |
| `SMTP_PASS` | No | Gmail app password for the SMTP account. |
| `HR_EMAIL` | No | Recipient address for offer letter, ID card, and NDA submissions. |
| `GEMINI_API_KEY` | No | Used by the `api/ask.js` AI chat endpoint. |
| `GROQ_API_KEY` | No | Alternative AI provider key for the ask endpoint. |
| `NOTIFY_EMAIL` | No | Email to notify on tool registrations (`api/register.js`). |

> **Never commit `.env` files.** They are excluded by `.gitignore`.

---

## Deployment

The frontend is deployed on **Vercel**. The configuration lives in `vercel.json`:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/api",      "destination": "/api/index.js" },
    { "source": "/api/(.*)", "destination": "/api/index.js" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}
```

### How it works

- **Frontend** — Vite builds to `dist/`. Vercel serves it as a static site.
- **API** — The `api/` directory is deployed as Vercel Serverless Functions. `api/index.js` is a full Express app that handles all `/api/*` routes.
- **SPA routing** — Every non-API path is rewritten to `index.html` so React Router (Wouter) handles client-side navigation.
- **Deployment trigger** — Vercel watches the connected GitHub repository. Every push to the linked branch triggers a new build and deployment automatically, provided Vercel is connected to the repository.

### Important deployment notes

- The `server/` directory is for **local development only**. In production, `api/index.js` is the API.
- Set all required environment variables in the Vercel project dashboard under **Settings → Environment Variables**. Do not commit them.
- The `dist/` directory is generated by the build and is excluded from Git via `.gitignore`. Vercel runs the build itself.

---

## Adding a New Blog Post

Follow these steps exactly to publish a new article.

**1. Create the Markdown file**

Create a new `.md` file in `src/content/blogs/`. Use lowercase kebab-case for the filename — this becomes the URL slug.

```
src/content/blogs/your-post-slug.md
```

**2. Add the frontmatter**

```markdown
---
title: "Your Article Title"
date: 2026-12-10
category: "Agency Life"
excerpt: "A concise 1–2 sentence summary. This is used as the SEO meta description and card preview text."
thumbnail: /blog-covers/your-cover-image.jpg
published: true
---
```

**3. Add a cover image**

Place the cover image in `public/blog-covers/`. Recommended formats: `.jpg`, `.png`, `.svg`. Recommended aspect ratio: 16:7 (the hero image slot) or 16:9 (card thumbnails).

```
public/blog-covers/your-cover-image.jpg
```

**4. Write the article body**

Below the closing `---`, write the article content using supported Markdown:

```markdown
Introduction paragraph.

## Section Heading

Body text. Use plain prose — do not use markdown link syntax [text](url)
as the renderer does not support it. Mention Belvo or other entities by name.

## Another Section

- Bullet point one
- Bullet point two
- Bullet point three
```

**5. Update the sitemap**

Add a `<url>` entry to `public/sitemap.xml`:

```xml
<url><loc>https://belvo.agency/blogs/your-post-slug</loc><priority>0.8</priority></url>
```

**6. Run a local build**

```bash
npm run build
```

Confirm it completes with zero errors. A build failure means something in the frontmatter or file is malformed.

**7. Test the route**

```bash
npm run dev
```

Navigate to `http://localhost:5173/blogs/your-post-slug` and verify:
- The article renders correctly
- The title, category pill, date, and thumbnail all appear
- The article shows up on the `/blogs` listing page

**8. Commit and push**

```bash
git add src/content/blogs/your-post-slug.md
git add public/blog-covers/your-cover-image.jpg
git add public/sitemap.xml
git commit -m "feat(blog): add 'Your Article Title'"
git push origin master
```

Vercel will deploy automatically once the push lands.

---

## Adding Images and Assets

All public assets belong in the `public/` directory. They are copied verbatim to `dist/` during the build and are referenced with paths starting from `/`.

| Asset type | Directory | Reference example |
|-----------|-----------|-------------------|
| Blog cover images | `public/blog-covers/` | `/blog-covers/my-image.jpg` |
| Newsletter covers | `public/newsletter-covers/` | `/newsletter-covers/my-cover.svg` |
| Case study PDFs | `public/case-studies/` | `/case-studies/my-study.pdf` |
| Case study covers | `public/case-studies/covers/` | `/case-studies/covers/my-cover.png` |
| Downloadable notes/PDFs | `public/notes/` | `/notes/my-notes.pdf` |
| Videos | `public/videos/` | `/videos/my-video.mp4` |
| General images | `public/` | `/my-image.jpg` |

Team member portraits are handled differently — they live in `src/collectives/` and are imported directly by Vite at build time (not served from `public/`).

**Image optimisation:** Compress images before committing. Large unoptimised images in `public/` increase build output size and slow page loads. The build output already flags chunks over 500 kB.

---

## Development Guidelines

- **Follow existing conventions.** Look at an existing page or section before creating a new one. Naming, styling patterns (inline styles with CSS variables), and component structure are consistent across the codebase.
- **Reuse existing components.** `SEO`, `Footer`, `Navbar`, `AnimatedSection`, and the Radix UI primitives in `src/components/ui/` are available to all pages.
- **CSS variables for theming.** The design system uses CSS custom properties (`var(--belvo-bg)`, `var(--belvo-text-1)`, etc.) for all colours. Do not hardcode colour values that should change with the theme.
- **No unnecessary refactors.** Add what is needed; leave the rest as-is.
- **Test locally before pushing.** Run `npm run build` and confirm zero errors before pushing to the main branch.
- **Keep SEO accurate.** Every new page should include an `<SEO>` component with a real `title`, `description`, and `path`.
- **Blog frontmatter must be valid.** A single missing required field silently drops the post from all listings with no error shown to the user.
- **Do not commit secrets.** `.env`, API keys, passwords, and tokens must stay out of the repository.

---

## Git Workflow

This repository currently uses a single `master` branch. There is no enforced branching strategy in the configuration.

**Recommended flow:**

```bash
# 1. Pull the latest changes before starting
git pull origin master

# 2. Make your changes

# 3. Run the build locally to catch errors
npm run build

# 4. Stage only the files you changed
git add <specific files>

# 5. Commit with a clear message
git commit -m "feat(blog): add new article on X"
# or
git commit -m "fix: correct sitemap entry for /blogs/Y"
# or
git commit -m "chore: update team member photo for Z"

# 6. Push to the remote
git push origin master
```

If the repository moves to a PR-based workflow in future, create a feature branch (`git checkout -b feat/your-feature`), push it, and open a pull request against `master`.

**Conventional commit prefixes used in this project:**

| Prefix | Use for |
|--------|---------|
| `feat` | New features, new blog posts, new pages |
| `fix` | Bug fixes |
| `chore` | Dependency updates, config changes, sitemap updates |
| `style` | Visual/CSS changes with no functional impact |
| `docs` | README and documentation updates |

---

## Troubleshooting

**`npm install` fails with `ENOTEMPTY` on Windows**

This is a Windows path-length issue with nested `node_modules` (observed with `react-day-picker/date-fns`). Fix:

```bash
# Delete node_modules completely, then reinstall with deduplication
Remove-Item -Recurse -Force node_modules
npm install --prefer-dedupe
```

**Build fails with TypeScript errors**

Run `npm run build` and read the error output. Common causes:
- A missing `export` in a new file
- An incorrect import path (`@/` alias resolves to `src/`)
- A type mismatch in a new component prop

**A new blog post is not appearing on the listing page**

Check in this order:
1. `published: true` is set in frontmatter (not `false` or missing)
2. All five required fields (`title`, `date`, `category`, `excerpt`, `thumbnail`) are present
3. The frontmatter block opens and closes with exactly `---` on its own line
4. Run `npm run build` — if the parser silently rejects the file, the build still succeeds but the post is absent

**Blog article shows "Article not found"**

The URL slug must exactly match the filename (without `.md`). Confirm the filename uses only lowercase letters, numbers, and hyphens.

**Cover image not displaying**

- Confirm the file exists in `public/blog-covers/`
- Confirm the `thumbnail` path in frontmatter starts with `/blog-covers/` (leading slash required)
- Confirm the filename and extension match exactly (case-sensitive on Linux/Vercel)

**Admin or intern login not working locally**

The Express server must be running. Start it with `npm run dev` from the `server/` directory. Confirm `server/.env` exists and contains `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `JWT_SECRET`.

**API calls returning 404 locally**

Vite proxies `/api/*` to `http://localhost:3001`. If the server is not running on port 3001, all API calls will 404. Check the `PORT` value in `server/.env`.

**Sitemap not updated after adding a new page**

`public/sitemap.xml` is maintained manually. Add the new URL entry and commit the file alongside the new content.

**`process.env` variables not available in the browser**

Browser code uses `import.meta.env.VITE_*`. Variables without the `VITE_` prefix are not injected into the client bundle by Vite. Only use `process.env` in server-side code (`server/`, `api/`).

---

## Security Notes

- **Never commit secrets.** `.env` files are in `.gitignore`. Keep them there. Rotate any secret that is accidentally committed.
- **Environment variables in Vercel** must be set via the Vercel dashboard, not via committed files.
- **Admin routes are JWT-protected.** The JWT secret must be a long, random, unique string in production — never the development default.
- **Rate limiting** is applied to login and OTP endpoints (`express-rate-limit`) in both `server/` and `api/`. Do not remove these without an alternative control in place.
- **The intern portal has an offline fallback** that accepts any recognised username/password combination locally when the backend is unreachable. This is intentional for usability, but means the intern dashboard is not suitable for protecting sensitive data.
- **File uploads** (member photos via multer) are restricted to JPEG, PNG, WebP, and GIF, with a 5 MB size limit. Do not relax these constraints without reviewing the upload handling code.
- **Do not expose MongoDB credentials** in client-side code, public files, or commit history.
- **Input validation** on forms uses Zod schemas. When adding new API endpoints, validate all incoming fields before processing.

---

## Deployment Checklist

Use this checklist before every production deployment.

- [ ] `npm run build` completes with zero errors and zero TypeScript errors
- [ ] All new pages tested locally at their actual routes
- [ ] New blog post visible on `/blogs` listing and renders correctly at `/blogs/[slug]`
- [ ] Blog frontmatter: `title`, `date`, `category`, `excerpt`, `thumbnail`, `published: true` all set
- [ ] Blog `excerpt` is 120–160 characters (doubles as meta description)
- [ ] Cover image exists in `public/blog-covers/` and path in frontmatter is correct
- [ ] `public/sitemap.xml` updated with any new page or blog URLs
- [ ] No broken internal links or missing asset paths
- [ ] No `.env` files, secrets, API keys, or passwords staged for commit (`git status` check)
- [ ] Only the intended files are staged (`git diff --staged` check)
- [ ] Responsive layout checked on mobile viewport
- [ ] Commit message follows the project convention

---

## License

No license file is present in this repository. Licensing terms should be confirmed with the project owner before reuse or distribution of any code or content.

---

## Contact / Ownership

This platform is owned and operated by **Belvo Ventures Group**.

Website: [belvo.buzz](https://belvo.buzz)  
GitHub: [github.com/realhrishikeshmishra-afk/Belvo](https://github.com/realhrishikeshmishra-afk/Belvo)
