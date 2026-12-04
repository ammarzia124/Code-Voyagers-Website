# AI_CONTEXT.md — The Constitution

**Version:** 1.0  
**Last Updated:** November 13, 2026  
**Related Files:** [CLAUDE.md](./CLAUDE.md), [PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md), [SYSTEM_LEDGER.md](./SYSTEM_LEDGER.md)

---

## Purpose

This file serves as the **universal AI agent constitution** for the Code Voyagers website project. It ensures context persistence across sessions, prevents memory decay, and enforces strict architectural governance for ANY AI coding agent (Claude Code, Cursor, Windsurf, Copilot, etc.).

**Core Principle:** All AI agents working on this project MUST read this file before beginning any work.

---

## Project Identity

**Name:** Code Voyagers Website  
**Type:** Marketing website with backend API  
**Purpose:** Professional online presence for Code Voyagers, an AI agents and automation studio based in Lahore, Pakistan.

**Positioning:** AI agents and automation studio (not generic IT services)

**Target Audience:** Owners, founders and operations leads at small and mid-sized businesses (10 to 500 people) who lose hours every week to manual, repeated work.

**Brand Personality:** Calm, clear, confident, honest. We never oversell. We explain things in plain words. Specific about tasks, hours, and tools. Never vague ("digital solutions") or hype-driven ("revolutionary", "game-changing").

**Core Promise:** We build AI agents that do the work. Fixed scope. Fixed price. You own the code.

**Detailed Specifications:** See [CLAUDE.md](./CLAUDE.md) sections 1-2 for complete brand guidelines, services, and positioning.

---

## Tech Stack

### Frontend
- **Framework:** Next.js 15+ (App Router, Server Components)
- **Language:** TypeScript 5+ (strict mode enabled)
- **Styling:** Tailwind CSS 4 (Turbopack-based)
- **Fonts:** Plus Jakarta Sans (self-hosted via `next/font/google`)
- **Icons:** lucide-react (tree-shakeable)
- **Animation:** motion (Framer Motion, used sparingly)
- **Package Manager:** npm (CLAUDE.md specifies pnpm but project uses npm - use npm)

### Backend
- **Framework:** Express.js
- **Database:** MongoDB
- **API Port:** 5000 (development), TBD (production)
- **Language:** JavaScript (Node.js)

### Engineering Rationale
- **Next.js over Vite:** SSR fixes 404s, improves SEO, better performance
- **TypeScript strict mode:** Catches errors early, better DX
- **Tailwind CSS:** Fast, maintainable, uses design tokens
- **Self-hosted fonts:** No layout shift, better performance

**Detailed Stack:** See [CLAUDE.md](./CLAUDE.md) section 5 for complete dependency list and version requirements.

---

## Architecture

### Directory Hierarchy

```
Code Voyagers Website/
├── AI_CONTEXT.md           ← YOU ARE HERE (The Constitution)
├── PROJECT_ROADMAP.md      ← Phase tracking and milestones
├── SYSTEM_LEDGER.md        ← File changes and current state
├── CLAUDE.md               ← Detailed project brief (read this!)
├── README.md
├── frontend/               ← Next.js application
│   ├── src/
│   │   ├── app/           ← Next.js App Router pages
│   │   ├── components/    ← React components (ui/, layout/, sections/, forms/, graphics/)
│   │   ├── content/       ← TypeScript content files (type-safe data)
│   │   ├── lib/           ← Utilities (fonts, seo, validation, rate-limit)
│   │   └── types/         ← TypeScript type definitions
│   ├── public/            ← Static assets (images, favicon)
│   ├── package.json
│   └── next.config.ts
├── backend/               ← Express API server
│   ├── src/
│   │   ├── config/       ← Environment and CORS config
│   │   ├── controllers/  ← Route handlers
│   │   ├── middleware/   ← Auth, rate limiting, error handling
│   │   ├── routes/       ← API routes
│   │   └── services/     ← Business logic (mailer, etc.)
│   ├── server.js
│   └── .env
└── database/             ← MongoDB models and seeds
    ├── models/
    └── seeds/
```

### Design Patterns
- **Frontend:** React Server Components (RSC) + Client Components where needed
- **Component Structure:** Atomic design (ui/ primitives, composed in sections/)
- **State Management:** React hooks only (useState, useReducer) - no global state needed for v1
- **Data Flow:** Type-safe content files → components (no CMS for v1)
- **API Integration:** Next.js Route Handlers + Server Actions
- **Styling:** Tailwind utility classes with design tokens

### File Boundaries
- **One component per file** (except barrel exports)
- **Co-locate styles** (Tailwind in same file)
- **Tests in `__tests__`** subdirectories
- **Content separate from components** (src/content/)

**Detailed Architecture:** See [CLAUDE.md](./CLAUDE.md) section 6 for exact folder structure with comments.

---

## Design Tokens

### Typography
- **Font Family:** Plus Jakarta Sans (weights: 400, 500, 600, 700, 800)
- **Mono Font:** JetBrains Mono (weight: 400, optional for labels)

**Type Scale:**
| Element | Desktop | Mobile | Weight | Details |
|---------|---------|--------|--------|---------|
| Hero H1 | 80px | 44px | 800 | Letter-spacing: -0.03em |
| Section H2 | 48px | 32px | 800 | Letter-spacing: -0.02em |
| Card H3 | 22px | 20px | 700 | — |
| Body | 18px | 16px | 400 | Line-height: 1.6 |
| Eyebrow | 13px | 12px | 700 | ALL CAPS, letter-spacing: 0.18em |

### Colors (Black & White System)
| Token | Value | CSS Var | Usage |
|-------|-------|---------|-------|
| Ink | `#0A0A0A` | `--ink` | Main text, primary buttons, dark sections |
| Paper | `#FFFFFF` | `--paper` | Main background |
| Paper Soft | `#F5F5F3` | `--paper-soft` | Soft alternate sections |
| Line | `#E5E5E5` | `--line` | Borders and dividers |
| Muted | `#6B6B6B` | `--muted` | Secondary text |
| Live (accent) | `#16A34A` | `--live` | Status indicators ONLY |

**Rule:** Green (#16A34A) is used ONLY for small status indicators ("Live"). No gradients, no template blues.

### Component Spacing
- **Container max-width:** 1280px
- **Section padding:** 120px (desktop), 80px (mobile)
- **Card padding:** 32px (desktop), 24px (mobile)
- **Button padding:** 16px 32px
- **Gap standard:** 16px, 24px, 32px, 48px

### Light + Dark Mode
- **v1 Scope:** Light mode only
- **Future:** Dark mode support planned (section colors defined in CLAUDE.md)

**Detailed Design System:** See [CLAUDE.md](./CLAUDE.md) section 4 for complete visual specifications.

---

## Strict Rules

### NEVER Do These Things

❌ **Content Authenticity (Critical):**
- NEVER invent fake clients, logos, testimonials, statistics, or awards
- NEVER use company names/logos without explicit permission
- NEVER create fake phone numbers (e.g., "+1 555-...")
- NEVER fabricate API contracts, library methods, or technical specifications

❌ **Code Quality:**
- NEVER skip TypeScript errors with `// @ts-ignore`
- NEVER commit secrets, API keys, or credentials
- NEVER add dependencies not listed in CLAUDE.md section 5
- NEVER use magic values - use design tokens from `src/app/globals.css`
- NEVER create documentation files (*.md) unless explicitly requested

❌ **Architecture:**
- NEVER bypass the folder structure defined in CLAUDE.md section 6
- NEVER create global state management (Redux, Zustand) for v1
- NEVER add CSS-in-JS libraries (styled-components, emotion)
- NEVER use barrel imports that create circular dependencies

❌ **Git & Process:**
- NEVER commit directly without running quality gates (lint, typecheck, build)
- NEVER use `--no-verify` or `--no-gpg-sign` on git commands
- NEVER force-push to main/master
- NEVER amend commits unless explicitly requested

### ALWAYS Do These Things

✅ **Planning & Approval:**
- ALWAYS present a complete implementation plan and wait for explicit user approval before making file edits or structural changes
- ALWAYS read AI_CONTEXT.md, PROJECT_ROADMAP.md, and SYSTEM_LEDGER.md at session start
- ALWAYS update SYSTEM_LEDGER.md when creating/modifying files
- ALWAYS update PROJECT_ROADMAP.md when completing phases

✅ **Content Integrity:**
- ALWAYS use `[[ADD: description]]` format for unknown facts
- ALWAYS hide sections when data arrays are empty (check `if (array.length === 0) return null`)
- ALWAYS mark demo/example content with `isInternalBuild: true` flag
- ALWAYS verify technical claims are accurate (no hallucinated APIs)

✅ **Code Quality:**
- ALWAYS use TypeScript strict mode
- ALWAYS run `npm run lint` before committing
- ALWAYS run `npm run build` to verify production build
- ALWAYS fix all type errors immediately
- ALWAYS use design tokens (CSS variables) instead of hardcoded colors

✅ **Component Standards:**
- ALWAYS use Server Components by default, Client Components only when needed (`'use client'`)
- ALWAYS destructure props in function signature
- ALWAYS export components as default (except ui/ primitives)
- ALWAYS use `cn()` helper for conditional classes

✅ **Error Handling:**
- ALWAYS validate user input with Zod schemas
- ALWAYS handle API errors gracefully
- ALWAYS provide meaningful error messages
- ALWAYS log errors server-side

---

## Model & Tool Strategy

### Model Routing
- **Default:** Claude Sonnet 4.5 (this session)
- **Fallback:** Any Claude 3.5+ model
- **Planning:** Plan agent for multi-step implementations
- **Research:** Explore agent for codebase search

### Tool Execution Boundaries
- **Read-only tools:** Always allowed (Read, Grep, Glob)
- **Mutating tools:** Require plan approval (Edit, Write, Bash)
- **Destructive tools:** Require explicit confirmation (git reset, rm -rf)

### Agent Coordination
When multiple AI sessions work on this project:
1. **Check SYSTEM_LEDGER.md** for recent changes
2. **Check PROJECT_ROADMAP.md** for current active phase
3. **Never work on same files simultaneously** without coordination
4. **Update ledger immediately** after file changes

---

## i18n & Localization

### Current Scope (v1)
- **Language:** English only
- **Character Script:** Latin alphabet
- **Text Direction:** LTR (left-to-right)
- **Date Format:** November 13, 2026 (Month DD, YYYY)
- **Number Format:** US format (1,234.56)

### Future Considerations
- Urdu language support (RTL) for local market
- Multi-language routing via Next.js i18n
- Localized content files (content/en/, content/ur/)

---

## Global Authenticity Rule

**THIS IS THE MOST IMPORTANT RULE IN THIS FILE.**

### Technical Claims
All code, APIs, library methods, and technical specifications MUST be verifiable:
- ✅ `import { Button } from 'lucide-react'` - Real library in package.json
- ❌ `import { Button } from 'fictional-ui'` - Does not exist
- ✅ `next/font/google` - Real Next.js feature
- ❌ `next/font/adobe` - Does not exist

### Statistics & Data
All numbers, metrics, and statistics MUST cite valid sources:
- ✅ "According to McKinsey 2024 report..." (with link)
- ❌ "90% of businesses save time with AI" (unverified claim)
- ✅ `[[ADD: number of projects completed]]` (placeholder for real data)

### Content Verification
All client work, testimonials, and case studies MUST be real or clearly marked as demos:
- ✅ `isInternalBuild: true` with visible "Internal Build" badge
- ✅ Real client name with permission + real results
- ❌ "John D." testimonial with no last name or company

### Enforcement
If you cannot verify a fact:
1. Use `[[ADD: description]]` placeholder format
2. Mark as `isInternalBuild: true` if demo/example
3. Ask the user for verification
4. NEVER fabricate or assume

**Violations of this rule compromise the entire project's credibility.**

---

## Session Management

### Session Boot Sequences

#### Full Boot (New Session Start)
```
You are beginning a new session on the Code Voyagers website project.

1. Read AI_CONTEXT.md (this file) - The Constitution
2. Read PROJECT_ROADMAP.md - Current active phase and milestones
3. Read SYSTEM_LEDGER.md - Recent changes and current state
4. Read CLAUDE.md - Detailed project brief and specifications

Confirm you understand:
- The project architecture and design system
- The strict authenticity and quality rules
- The current active phase
- Any known issues or blockers

Then we can begin working.
```

#### Quick Boot (Context Refresh)
```
Quick context refresh for Code Voyagers website:

1. Read AI_CONTEXT.md - Core rules and architecture
2. Read SYSTEM_LEDGER.md - Latest changes and state

Resume work from where we left off.
```

### Session Close-Out Procedure

Before ending a session:
```
Session close-out for Code Voyagers website:

1. Update PROJECT_ROADMAP.md:
   - Mark completed phases/tasks
   - Update current active phase if changed
   - Add any new milestones discovered

2. Update SYSTEM_LEDGER.md:
   - Log all files created/modified with timestamps
   - Update current state (build status, test status, etc.)
   - Document any new issues or technical debt
   - List immediate next actions for next session

3. Run quality gates:
   - npm run lint (fix all errors)
   - npm run build (ensure it succeeds)

4. Confirm all changes are documented before ending.
```

### Mandatory Planning Governance

**CRITICAL RULE:** NEVER make direct file edits, write code, or execute mutating commands without:

1. **Presenting a complete, detailed implementation plan** that includes:
   - Files that will be created/modified
   - Architectural approach and rationale
   - Potential risks or side effects
   - Testing/verification strategy

2. **Receiving explicit user approval** - Wait for user to say:
   - "Approved", "Go ahead", "Looks good", "Proceed", or similar
   - Do NOT proceed with just "ok" if context is ambiguous

3. **Exceptions to approval requirement:**
   - Read-only operations (Read, Grep, Glob)
   - Running quality gates (lint, typecheck, build)
   - Documentation updates to SYSTEM_LEDGER.md or PROJECT_ROADMAP.md

**Violation of this rule can lead to wasted work or incorrect implementation.**

---

## Component Patterns & Code Conventions

### Component Structure

**Server Component (default):**
```typescript
// src/components/sections/HeroSection.tsx
import { Container } from '@/components/ui/container'
import { site } from '@/content/site'

export default function HeroSection() {
  return (
    <section className="bg-ink text-paper py-24">
      <Container>
        <h1 className="text-[80px] font-extrabold leading-tight">
          {site.tagline}
        </h1>
      </Container>
    </section>
  )
}
```

**Client Component (when needed):**
```typescript
// src/components/ui/button.tsx
'use client'

import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'px-8 py-4 font-semibold transition-opacity hover:opacity-80',
        variant === 'primary' && 'bg-ink text-paper',
        variant === 'secondary' && 'bg-paper text-ink border border-line',
        className
      )}
      {...props}
    />
  )
}
```

### Naming Conventions
- **Components:** PascalCase (`HeroSection.tsx`, `Button.tsx`)
- **Files:** kebab-case for non-components (`utils.ts`, `site.ts`)
- **CSS Variables:** kebab-case with `--` prefix (`--ink`, `--paper-soft`)
- **Functions:** camelCase (`cn()`, `validateEmail()`)
- **Types/Interfaces:** PascalCase (`Service`, `WorkItem`)

### Import Organization
```typescript
// 1. React and Next.js
import { useState } from 'react'
import Image from 'next/image'

// 2. Third-party libraries
import { motion } from 'motion/react'
import { Send } from 'lucide-react'

// 3. Internal absolute imports (aliased)
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'
import { cn } from '@/lib/utils'

// 4. Types
import type { Service } from '@/types/content'
```

### Comment Style
- **Minimal comments** - code should be self-documenting
- **Use comments only for non-obvious logic:**
  ```typescript
  // Prevent hydration mismatch by only rendering on client
  if (!mounted) return null
  ```
- **No TODO comments** - use SYSTEM_LEDGER.md instead
- **No dead code comments** - delete unused code

---

## Testing Requirements

### v1 (Current Phase)
**Manual testing only:**
- ✅ TypeScript type checking (`npm run typecheck`)
- ✅ ESLint (`npm run lint`)
- ✅ Production build (`npm run build`)
- ✅ Manual browser testing of changed pages
- ✅ Responsive design testing (mobile, tablet, desktop)

### v2 (Future)
**Automated testing:**
- Unit tests (Vitest + React Testing Library)
- E2E tests (Playwright for critical flows)
- Visual regression tests (Chromatic or Percy)

### Quality Gates (Required Before Commit)
```bash
npm run lint      # Must pass with 0 errors
npm run typecheck # Must pass with 0 errors  
npm run build     # Must complete successfully
```

---

## Performance Requirements

### Lighthouse Targets (Minimum)
- **Performance:** 90+
- **Accessibility:** 95+
- **Best Practices:** 95+
- **SEO:** 95+

### Core Web Vitals
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

### Bundle Size
- **Initial JS bundle:** < 200 KB (gzipped)
- **Page-specific chunks:** < 50 KB each
- **Images:** WebP format, optimized with Next.js Image

### Implementation Rules
- Use Next.js Image component for all images
- Lazy load below-fold content
- Font loading with `next/font` (automatic optimization)
- Code split by route (Next.js automatic)
- Preload critical resources only

---

## Accessibility Standards

### WCAG Level
**Target:** WCAG 2.1 Level AA compliance

### Requirements
- ✅ All images have `alt` attributes
- ✅ Semantic HTML (proper heading hierarchy)
- ✅ Keyboard navigation support
- ✅ Focus visible states on interactive elements
- ✅ Color contrast ratio 4.5:1 minimum (text), 3:1 (large text)
- ✅ Form labels associated with inputs
- ✅ Skip to main content link
- ✅ ARIA labels where needed

### Testing Tools
- Browser DevTools Accessibility panel
- axe DevTools extension
- Keyboard navigation manual testing
- Screen reader testing (NVDA or VoiceOver)

---

## Security Checklist

### Environment Variables
- ✅ Never commit `.env` files
- ✅ Use `.env.example` for templates
- ✅ Prefix public variables with `NEXT_PUBLIC_`
- ✅ Validate all env vars at runtime

### Input Sanitization
- ✅ Validate all user input with Zod schemas
- ✅ Sanitize before database insertion
- ✅ Rate limit contact form submissions
- ✅ CAPTCHA for public forms (Phase 9)

### XSS Prevention
- ✅ React auto-escapes JSX content
- ✅ Never use `dangerouslySetInnerHTML` without sanitization
- ✅ CSP headers configured (Next.js config)

### CORS Configuration
- ✅ Backend whitelist: `http://localhost:3000` (dev), production domain
- ✅ Credentials allowed only for same-origin
- ✅ Explicit allowed methods and headers

### API Security
- ✅ Rate limiting on all public endpoints
- ✅ Input validation on server side
- ✅ Error messages don't leak sensitive info
- ✅ HTTPS only in production

---

## API Contract Definitions

### Backend Endpoints

**Contact Form Submission:**
```typescript
POST /api/contact

Request:
{
  name: string      // 1-100 chars
  email: string     // Valid email format
  company?: string  // Optional, 1-100 chars
  message: string   // 10-1000 chars
}

Response (Success):
{
  success: true,
  message: "Thank you! We'll be in touch soon."
}

Response (Error):
{
  success: false,
  error: string
}

Rate Limit: 3 requests per 15 minutes per IP
```

**Newsletter Subscription:**
```typescript
POST /api/newsletter/subscribe

Request:
{
  email: string  // Valid email format
}

Response (Success):
{
  success: true,
  message: "Subscribed successfully!"
}

Response (Error):
{
  success: false,
  error: string
}

Rate Limit: 5 requests per hour per IP
```

### Error Response Format
All API errors follow this structure:
```typescript
{
  success: false,
  error: string,           // User-facing message
  code?: string,           // Error code (optional)
  validationErrors?: {     // For validation failures
    field: string,
    message: string
  }[]
}
```

---

## Deployment Instructions

### Build Process
```bash
# 1. Install dependencies
npm install

# 2. Run quality gates
npm run lint
npm run typecheck
npm run build

# 3. Test production build locally
npm run start
```

### Environment Setup

**Frontend (.env.local):**
```bash
NEXT_PUBLIC_API_URL=https://api.codevoyagers.com
NEXT_PUBLIC_SITE_URL=https://codevoyagers.com
```

**Backend (.env):**
```bash
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://...
CORS_ORIGIN=https://codevoyagers.com
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=noreply@codevoyagers.com
EMAIL_PASSWORD=[[ADD: email password]]
```

### Vercel Deployment (Frontend)
1. Connect GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy from `main` branch
4. Configure custom domain
5. Enable automatic deployments

### Backend Deployment
- Platform: TBD (Render, Railway, or DigitalOcean)
- Database: MongoDB Atlas
- Process manager: PM2
- SSL: Let's Encrypt

### Rollback Procedure
1. Identify last working commit: `git log`
2. Revert to commit: `git revert <hash>`
3. Redeploy from reverted commit
4. Document incident in SYSTEM_LEDGER.md

---

## Monitoring & Observability

### Error Tracking (Future)
- **Tool:** Sentry (or similar)
- **Scope:** Frontend errors, API errors, build failures
- **Alerts:** Email + Slack integration

### Analytics (Future)
- **Tool:** Plausible Analytics (privacy-friendly)
- **Metrics:** Page views, bounce rate, conversion rate
- **Dashboard:** Accessible to team

### Performance Monitoring
- **Tool:** Vercel Analytics (built-in)
- **Metrics:** Core Web Vitals, load times
- **Alerts:** Performance degradation

### User Feedback
- **Contact form:** Primary feedback channel
- **Email:** [[ADD: support email]]
- **Response SLA:** 24-48 hours

---

## Multi-Agent Coordination

### Work-in-Progress Markers
When working on a multi-session task:
1. **Create a task marker in SYSTEM_LEDGER.md:**
   ```markdown
   ## Active Tasks
   - [Agent A] Implementing contact form validation (started Nov 13, 2026)
   - [Agent B] Building pricing page UI (started Nov 13, 2026)
   ```

2. **Update when switching files:**
   ```markdown
   ## File Locks
   - src/components/forms/ContactForm.tsx - Agent A - Nov 13, 2026
   ```

3. **Remove marker when task complete:**
   ```markdown
   ## Completed Tasks
   - ✅ Contact form validation (Agent A, Nov 13, 2026)
   ```

### Communication Protocol
- **Check SYSTEM_LEDGER.md first** before starting work
- **Never modify files another agent is working on** (check File Locks)
- **Update ledger immediately** after making changes
- **Resolve conflicts via user** if agents need same files

### Handoff Procedure
When handing off work to another agent:
1. Update SYSTEM_LEDGER.md with completed work
2. Update PROJECT_ROADMAP.md if phase changed
3. Document any blockers or decisions in SYSTEM_LEDGER.md
4. List immediate next steps clearly

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | Nov 13, 2026 | Initial AI Foundation System implementation | Claude Sonnet 4.5 |

---

## Related Documentation

- **[CLAUDE.md](./CLAUDE.md)** - Detailed project brief, design system, build sequence
- **[PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md)** - Phase tracking, milestones, current active phase
- **[SYSTEM_LEDGER.md](./SYSTEM_LEDGER.md)** - File changes, current state, known issues, next actions
- **[frontend/README.md](./frontend/README.md)** - Next.js specific documentation
- **[backend/README.md](./backend/README.md)** - Backend API documentation (TBD)

---

**END OF AI_CONTEXT.md**

**Remember:** This file is the constitution. Every AI agent working on this project MUST follow these rules. When in doubt, ask the user rather than making assumptions.
