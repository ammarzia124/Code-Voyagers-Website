# Code Voyagers — Project Brief

**AI Foundation System:** See [AI_CONTEXT.md](./AI_CONTEXT.md) for session management (boot/close-out procedures), [PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md) for phase tracking, and [SYSTEM_LEDGER.md](./SYSTEM_LEDGER.md) for current state.

This is the source of truth for rebuilding the Code Voyagers website. Read this file before every task.

---

## 1. Who We Are

Code Voyagers is an AI agents and automation studio based in Peshawar, Pakistan, working with clients worldwide. We design, build and ship AI Solutions and automations that run inside a client's existing tools.

**Positioning**: AI agents and automation studio (not generic IT services)

**Main promise**: We build AI agents that do the work. Fixed scope. Fixed price. You own the code.

**Target audience**: Owners, founders and operations leads at small and mid-sized businesses (10 to 500 people) who lose hours every week to manual, repeated work across email, spreadsheets, CRMs and documents.

**Brand personality**: Calm, clear, confident, honest. We never oversell. We explain things in plain words. Specific about tasks, hours, and tools. Never vague ("digital solutions") or hype-driven ("revolutionary", "game-changing").
## 2. What We Sell

**Only these 4 services appear on the main site:**

| Slug | Service | Description |
|------|---------|-------------|
| `ai-agents` | AI Agents | Agents that read, decide and act inside your tools, with human approval where it matters. |
| `workflow-automation` | Workflow Automation | Repeated tasks rebuilt so they run on their own, across email, sheets, CRM and internal tools. |
| `ai-web-apps` | AI-Powered Web & Apps | Websites and web apps with AI built in from day one. |
| `ai-audit` | AI Audit | We find where AI is worth it in your business, and where it is not. |

**Not shown on the main site** (but available to existing clients): Graphic design, video editing, general digital marketing.

## 3. The Honesty Rules

**MOST IMPORTANT SECTION** — These rules exist because the old website lost trust with fake-looking content.

### Core Principles

1. **Never invent**: Never fake clients, logos, testimonials, statistics, ratings, awards, phone numbers, or results. Every fact must be real and verifiable.

2. **Use placeholders for unknown facts**: Format: `[[ADD: description]]`. Example: `[[ADD: number of projects shipped]]`. These are searchable and must be filled before launch.

3. **Hide empty sections automatically**: Sections that depend on real proof (logos, testimonials, case studies, stats) must hide themselves when their data array is empty. Better to show nothing than fake content. Check: `if (testimonials.length === 0) return null`

4. **Label demos clearly**: Demo or example workflows must be marked "Example workflow" or "Internal build". Use `isInternalBuild: true` flag in work items. Show a visible badge in the UI.

5. **No borrowed credibility**: Do not use names or logos of other companies (Microsoft, Google, AWS, etc.) unless they are confirmed, real clients. "Inspired by tools like X" is different from "Trusted by X".

6. **Consistency everywhere**: Pricing, process, and promises must match across all pages. If homepage says "2-week delivery", pricing page must say the same. One source of truth for each fact (content files).

### What Research Taught Us

From analyzing 5 competing agencies, the blueprint found that **proof beats design**:
- Morningside AI's real logos and case studies built more trust than any animation
- OBSADO's live project links were more convincing than beautiful mockups
- Sites with fake testimonials (first names only, no photos) lost credibility
- A simple site with real proof wins over a beautiful site with fake proof
## 4. Design System

### Philosophy
Bold black and white, inspired by OBSADO and Immersive Garden. Clean, professional, fast. No unnecessary creativity — the work speaks for itself.

### Typography

**Primary font**: Plus Jakarta Sans (Google Fonts via `next/font/google`)
- Weights: 400 (regular), 500 (medium), 600 (semi-bold), 700 (bold), 800 (extra-bold)
- Variable: `--font-sans`
- Display: `swap` (prevents invisible text)

**Mono font**: JetBrains Mono (optional, for small "agent" labels only)
- Weight: 400
- Variable: `--font-mono`

**Type scale** (desktop / mobile):

| Element | Desktop | Mobile | Weight | Details |
|---------|---------|--------|--------|---------|
| Hero H1 | 80px | 44px | 800 | Letter-spacing: -0.03em, Line-height: 1.05 |
| Section H2 | 48px | 32px | 800 | Letter-spacing: -0.02em, Line-height: 1.1 |
| Card H3 | 22px | 20px | 700 | — |
| Body text | 18px | 16px | 400 | Line-height: 1.6 |
| Eyebrow label | 13px | 12px | 700 | ALL CAPS, letter-spacing: 0.18em |

### Colors

**Black and white with one tiny accent** (green for "Live" status only):

| Token | Value | CSS Var | Usage |
|-------|-------|---------|-------|
| Ink | `#0A0A0A` | `--ink` | Main text, primary buttons, dark sections |
| Paper | `#FFFFFF` | `--paper` | Main background |
| Paper Soft | `#F5F5F3` | `--paper-soft` | Soft alternate sections |
| Line | `#E5E5E5` | `--line` | Borders and dividers |
| Muted | `#6B6B6B` | `--muted` | Secondary text, hints |
| Live (accent) | `#16A34A` | `--live` | Small "Live" or "Active" status dots only |

**Usage rules**:
- Green (`#16A34A`) is used ONLY for small status indicators ("Live" on a real project)
- No gradients, no template blues, no decorative colors

### Visual Elements

**Buttons**: Primary: Black background, white text. Secondary: White background, black border, black text. Hover: Subtle opacity change.

**Cards**: White background, thin gray border (`#E5E5E5`), border turns black on hover. No shadows.

**Dark sections**: Full black (`#0A0A0A`) background. Used for: Process, Final CTA. White text, high contrast.

**Diagrams**: Thin black line drawings in SVG. Simple flow diagrams. No stock photos, no 3D, no decorative illustrations.

**Photos**: Real founder photo only (black and white filter recommended). Real project screenshots only. No stock photos.

### Animation

**Speed rule**: The hero headline must be visible instantly. No loading screens.

**Motion principles**: Short (under 400ms), subtle (small movements, gentle fades), disabled when user prefers reduced motion (`prefers-reduced-motion: reduce`). Never animate or hide the main headline.
## 5. Tech Stack

| Category | Choice | Why |
|----------|--------|-----|
| Framework | **Next.js** (latest stable, App Router) | SSR fixes 404s, improves SEO, enables better performance |
| Language | **TypeScript** (strict mode) | Type safety, better DX, catches errors early |
| Styling | **Tailwind CSS** | Fast, maintainable, uses design tokens |
| Fonts | **next/font** (Google Fonts) | Self-hosted at build time, no layout shift, fast |
| Icons | **lucide-react** | Clean, consistent, tree-shakeable |
| Animation | **motion** (Framer Motion) | Used lightly for subtle effects |
| Content | **TypeScript files** (`src/content/`) | Type-safe, easy to update, no CMS needed for v1 |
| Blog | **MDX** (optional, later) | Markdown with components |
| Forms | **Next.js Route Handler** + **zod** | Server-side validation, secure |
| Hosting | **Vercel** (own domain) | Fast worldwide, zero-config, professional address |
| Package manager | **pnpm** | Fast, efficient, saves disk space |

**Key dependencies**:
- `lucide-react` — Icons
- `motion` — Animations
- `zod` — Form validation
- `clsx` + `tailwind-merge` — Class utility (`cn()` helper)
- `prettier` + `prettier-plugin-tailwindcss` — Code formatting
## 6. Folder Structure

**This is the required structure. Follow it exactly.**

```
frontend/
├── CLAUDE.md                    # This file
├── README.md                    # How to run, build, deploy
├── .env.example                 # Template (no secrets)
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── founder/             # Real founder photo(s) only
│       └── work/                # Real project screenshots only
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout (fonts, metadata, Header, Footer)
│   │   ├── page.tsx             # Homepage (11 sections)
│   │   ├── globals.css          # Tailwind directives, design tokens
│   │   ├── services/[slug]/page.tsx
│   │   ├── work/[slug]/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── blog/[slug]/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── not-found.tsx
│   │   ├── api/contact/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── opengraph-image.tsx
│   ├── components/
│   │   ├── ui/                  # Reusable primitives
│   │   ├── layout/              # Header, Footer, MobileMenu, SkipLink
│   │   ├── sections/            # Homepage sections
│   │   ├── graphics/            # HeroDiagram (SVG)
│   │   └── forms/               # ContactForm
│   ├── content/
│   │   ├── site.ts              # Company info, contact details
│   │   ├── services.ts          # 4 services array
│   │   ├── work.ts              # Real projects (empty initially)
│   │   ├── testimonials.ts      # Real testimonials (empty initially)
│   │   ├── pricing.ts           # 3 pricing tiers
│   │   ├── faq.ts               # FAQ items
│   │   └── blog/                # MDX posts (optional for v1)
│   ├── lib/
│   │   ├── fonts.ts             # next/font configuration
│   │   ├── seo.ts               # Metadata helpers
│   │   ├── validation.ts        # Zod schemas
│   │   ├── rate-limit.ts        # Simple rate limiter
│   │   └── utils.ts             # cn(), isPlaceholder(), findPlaceholders()
│   └── types/
│       └── content.ts           # TypeScript interfaces
└── tests/
    └── e2e/                     # Playwright tests (later)
```

**Files that wait for real content**:
- `work.ts` - starts as `export const work: WorkItem[] = []`
- `testimonials.ts` - starts as `export const testimonials: Testimonial[] = []`
## 7. Content Types

**Define these in `src/types/content.ts`:**

```typescript
export interface SiteConfig {
  name: string
  tagline: string
  description: string
  email: string
  phone: string
  city: string
  country: string
  socials: {
    linkedin?: string
    github?: string
    twitter?: string
  }
}

export interface Service {
  slug: string
  title: string
  description: string
  icon: string  // lucide-react icon name
}

export interface WorkItem {
  slug: string
  client: string
  clientType: string        // "E-commerce", "SaaS", etc.
  isInternalBuild: boolean  // true = demo, false = real client
  problem: string
  whatWeBuilt: string
  result: string            // One-line real result
  liveUrl?: string
  image?: string
  tags: string[]
  featured?: boolean
}

export interface Testimonial {
  name: string              // Full name, NEVER just first name
  role: string
  company: string
  quote: string
  linkedinUrl?: string
  photo?: string
}

export interface PricingPlan {
  id: string
  name: string
  price: string             // "From $X" or "Custom quote"
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
}

export interface FaqItem {
  question: string
  answer: string
}
```

---

## 8. Backend Connection

**The existing Express backend stays unchanged.**

**Backend API**: `http://localhost:5000` (development) → Update to production URL when deploying

**Public endpoints the frontend will use**:
- `POST /api/contact` — Contact form submissions (rate limited)
- `POST /api/newsletter/subscribe` — Newsletter signups (rate limited)

**Required backend change** (1 line):
Update `backend/.env`:
```bash
# Change from:
CORS_ORIGIN=http://localhost:5173

# To:
CORS_ORIGIN=http://localhost:3000
```

**Why**: Next.js dev server runs on port 3000, not 5173 (Vite's port).

---

## 9. The Build Sequence

**This project is built in 10 ordered prompts**:

1. **Project setup** — Next.js project, types, content files, helpers
2. **Design system** — Tailwind config, UI components, style preview
3. **Layout** — Header, Footer, navigation, 404 page
4. **Homepage Part 1** — Hero, Problem, Services
5. **Homepage Part 2** — Agents at Work, Process, Work, Testimonials
6. **Homepage Part 3** — Pricing, Founder, FAQ, Final CTA
7. **Inner pages** — Services detail, Work detail, About, Contact, Privacy, Terms
8. **Blog and SEO** — Blog system, metadata, sitemap, structured data
9. **Polish** — Animations, performance, accessibility
10. **Security** — Headers, form hardening, content audit, pre-launch checklist

---

## 10. Working Rules for Claude Code

**Before every task:**
1. Read this file (CLAUDE.md) completely
2. Understand which phase of the blueprint you're implementing
3. Check the honesty rules — especially for sections with client data

**During the task:**
1. Work in small, focused steps
2. Use TypeScript strict mode — fix type errors immediately
3. Follow the folder structure exactly (section 6)
4. Use design tokens from section 4 (no magic colors)
5. Write readable, maintainable code (no clever tricks)

**After every task:**
1. Run `pnpm lint` → fix all errors
2. Run `pnpm typecheck` → fix all type errors
3. Run `pnpm build` → ensure it completes successfully
4. Report: what changed, which files, any `[[ADD:]]` placeholders added

**Never:**
- Commit secrets or API keys
- Add fake content to bypass empty sections
- Skip TypeScript errors ("// @ts-ignore")
- Add new dependencies not listed in section 5

---

## 11. Pre-Launch Checklist

**Content**:
- [ ] All `[[ADD:]]` placeholders replaced with real information
- [ ] Real business email and phone number (no fake "+1 555" numbers)
- [ ] At least 2 real or "Internal build" projects in `work.ts`
- [ ] No company names/logos used without permission

**Technical**:
- [ ] `pnpm build` completes with zero errors
- [ ] Fonts load correctly (no fallback flash)
- [ ] All pages work when opened directly from a link (no 404s)
- [ ] Mobile layout works on phones and tablets
- [ ] Contact form submits successfully
- [ ] Environment variables set in Vercel
- [ ] Backend CORS updated to production domain

**SEO**:
- [ ] Every page has unique title and description
- [ ] Sitemap submitted to Google Search Console
- [ ] Own domain (not vercel.app)

---

**Version**: 1.0 (November 2026)