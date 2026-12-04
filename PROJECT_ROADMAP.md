# PROJECT_ROADMAP.md — The GPS

**Version:** 1.0  
**Last Updated:** November 13, 2026  
**Related Files:** [AI_CONTEXT.md](./AI_CONTEXT.md), [CLAUDE.md](./CLAUDE.md), [SYSTEM_LEDGER.md](./SYSTEM_LEDGER.md)

---

## Phase Overview

This roadmap tracks the 10-phase build sequence for the Code Voyagers website as defined in [CLAUDE.md](./CLAUDE.md) section 9.

**Legend:**
- ✅ **Complete** - Phase fully implemented and verified
- 🔴 **Active** - Currently in progress
- ⏳ **Pending** - Not yet started
- 🚧 **Blocked** - Cannot proceed until blocker resolved

| # | Phase | Status | Completion | Key Deliverables |
|---|-------|--------|------------|------------------|
| 1 | Project Setup | 🔴 **Active** | 60% | Types, content files, helpers |
| 2 | Design System | ⏳ Pending | 0% | Tailwind config, UI components |
| 3 | Layout | ⏳ Pending | 0% | Header, Footer, navigation, 404 |
| 4 | Homepage Part 1 | ⏳ Pending | 0% | Hero, Problem, Services |
| 5 | Homepage Part 2 | ⏳ Pending | 0% | Agents at Work, Process, Work, Testimonials |
| 6 | Homepage Part 3 | ⏳ Pending | 0% | Pricing, Founder, FAQ, Final CTA |
| 7 | Inner Pages | ⏳ Pending | 0% | Service detail, Work detail, About, Contact |
| 8 | Blog and SEO | ⏳ Pending | 0% | Blog system, metadata, sitemap |
| 9 | Polish | ⏳ Pending | 0% | Animations, performance, accessibility |
| 10 | Security | ⏳ Pending | 0% | Headers, form hardening, pre-launch audit |

---

## 🔴 Current Active Phase: Phase 1 — Project Setup

**Target Completion:** November 15, 2026  
**Owner:** AI Agent (Claude Sonnet 4.5)  
**Dependencies:** None

### Objectives
Set up the Next.js project foundation with TypeScript types, content files, and utility helpers.

### Deliverables

#### ✅ Completed
- [x] Next.js 15+ project initialized with App Router
- [x] TypeScript strict mode configured
- [x] Tailwind CSS 4 installed and configured
- [x] Plus Jakarta Sans font loaded via `next/font/google`
- [x] `src/types/content.ts` - Type definitions for all content
- [x] `src/content/site.ts` - Company info and contact details
- [x] `src/content/services.ts` - 4 services array
- [x] `src/lib/fonts.ts` - Font configuration
- [x] `src/lib/utils.ts` - `cn()` helper and utility functions
- [x] Project structure matches CLAUDE.md section 6
- [x] **AI Foundation System files created:**
  - [x] `AI_CONTEXT.md` - The Constitution
  - [x] `PROJECT_ROADMAP.md` - The GPS (this file)
  - [ ] `SYSTEM_LEDGER.md` - The Memory (in progress)

#### 🔄 In Progress
- [ ] `src/content/work.ts` - Real projects array (currently empty)
- [ ] `src/content/testimonials.ts` - Real testimonials array (currently empty)
- [ ] `src/content/pricing.ts` - 3 pricing tiers
- [ ] `src/content/faq.ts` - FAQ items
- [ ] `src/lib/seo.ts` - Metadata helpers
- [ ] `src/lib/validation.ts` - Zod schemas for forms
- [ ] `src/lib/rate-limit.ts` - Simple rate limiter

#### ⏸️ Pending
- [ ] Update `backend/.env` CORS_ORIGIN to `http://localhost:3000`
- [ ] Replace `[[ADD:]]` placeholders in `site.ts` with real data

### Exit Criteria
Phase 1 is complete when:
- ✅ All TypeScript types are defined
- ✅ All 7 content files exist (site, services, work, testimonials, pricing, faq, blog)
- ✅ All 5 lib utilities exist (fonts, utils, seo, validation, rate-limit)
- ✅ `npm run lint` passes with 0 errors
- ✅ `npm run typecheck` passes with 0 errors
- ✅ `npm run build` completes successfully
- ✅ No `[[ADD:]]` placeholders remain in committed code
- ✅ AI Foundation System files created and cross-referenced

### Known Issues
1. **Package manager mismatch:** CLAUDE.md specifies `pnpm` but project uses `npm` (package-lock.json exists). Decision: Continue with npm for v1.
2. **Duplicate CLAUDE.md:** Exists in both root and frontend/ directories. Decision: Keep root version as source of truth.
3. **Placeholder data:** `site.ts` contains `[[ADD: email]]`, `[[ADD: phone]]`, `[[ADD: LinkedIn URL]]`. Must be filled before Phase 3.

### Dependencies for Next Phase
Phase 2 (Design System) requires:
- Completed type definitions
- Design tokens documented in CLAUDE.md section 4
- `cn()` utility function working

---

## ⏳ Future Phases (Summary)

### Phase 2: Design System
**Deliverables:**
- `tailwind.config.ts` with design tokens
- `src/app/globals.css` with CSS variables
- UI components: Button, Card, Input, Textarea, Label, Badge, Container, Divider, Eyebrow, Section, StatusDot
- Component preview page for design review

**Exit Criteria:**
- All UI primitives built and typed
- Tailwind config matches CLAUDE.md design tokens
- Dark mode CSS variables defined (light mode only for v1)

---

### Phase 3: Layout
**Deliverables:**
- `src/app/layout.tsx` - Root layout with fonts and metadata
- `src/components/layout/Header.tsx` - Navigation header
- `src/components/layout/Footer.tsx` - Footer with links
- `src/components/layout/MobileMenu.tsx` - Mobile navigation
- `src/components/layout/SkipLink.tsx` - Accessibility skip link
- `src/app/not-found.tsx` - 404 page

**Exit Criteria:**
- Header and Footer render on all pages
- Mobile menu works on <768px screens
- Skip link present and functional
- 404 page shows for invalid routes

---

### Phase 4: Homepage Part 1
**Deliverables:**
- `src/app/page.tsx` - Homepage structure
- `src/components/sections/HeroSection.tsx` - Hero with headline and CTA
- `src/components/graphics/HeroDiagram.tsx` - SVG diagram
- `src/components/sections/ProblemSection.tsx` - Problem statement
- `src/components/sections/ServicesSection.tsx` - 4 services grid

**Exit Criteria:**
- Hero loads instantly (no animation blocking headline)
- Services pull from `services.ts` content file
- All sections match design system
- Responsive on mobile, tablet, desktop

---

### Phase 5: Homepage Part 2
**Deliverables:**
- `src/components/sections/AgentsAtWorkSection.tsx` - AI agents explanation
- `src/components/sections/ProcessSection.tsx` - How we work (dark section)
- `src/components/sections/WorkSection.tsx` - Featured projects
- `src/components/sections/TestimonialsSection.tsx` - Client testimonials

**Exit Criteria:**
- Work section hides if `work.length === 0`
- Testimonials section hides if `testimonials.length === 0`
- "Internal Build" badge shows on demo projects
- Process section has black background

---

### Phase 6: Homepage Part 3
**Deliverables:**
- `src/components/sections/PricingSection.tsx` - 3 pricing tiers
- `src/components/sections/FounderSection.tsx` - About founder
- `src/components/sections/FaqSection.tsx` - Accordion FAQ
- `src/components/sections/FinalCtaSection.tsx` - Bottom CTA (dark section)

**Exit Criteria:**
- Pricing pulls from `pricing.ts`
- FAQ pulls from `faq.ts`
- Founder section uses real photo (or placeholder with `[[ADD:]]`)
- Final CTA has contact link

---

### Phase 7: Inner Pages
**Deliverables:**
- `src/app/services/[slug]/page.tsx` - Service detail pages
- `src/app/work/[slug]/page.tsx` - Work detail pages
- `src/app/pricing/page.tsx` - Standalone pricing page
- `src/app/about/page.tsx` - About page
- `src/app/contact/page.tsx` - Contact page with form
- `src/components/forms/ContactForm.tsx` - Contact form component
- `src/app/privacy/page.tsx` - Privacy policy
- `src/app/terms/page.tsx` - Terms of service
- `src/app/api/contact/route.ts` - Contact form API handler

**Exit Criteria:**
- All pages render with correct metadata
- Contact form validates with Zod
- Contact form submits to backend successfully
- Service/Work pages generate from content files
- Privacy and Terms pages have real legal content (or `[[ADD:]]`)

---

### Phase 8: Blog and SEO
**Deliverables:**
- `src/content/blog/` - MDX blog posts directory
- `src/app/blog/[slug]/page.tsx` - Blog post page
- `src/app/sitemap.ts` - Dynamic sitemap
- `src/app/robots.ts` - Robots.txt
- `src/app/opengraph-image.tsx` - OG image generator
- `src/lib/seo.ts` - Metadata generation helpers
- Structured data (JSON-LD) for homepage and services

**Exit Criteria:**
- Blog posts render from MDX
- Sitemap includes all pages
- OG images generate correctly
- Metadata unique on every page
- Lighthouse SEO score 95+

---

### Phase 9: Polish
**Deliverables:**
- Subtle animations with motion (Framer Motion)
- Scroll-triggered fade-ins (respects `prefers-reduced-motion`)
- Image optimization (WebP, Next.js Image)
- Performance audit (Lighthouse)
- Accessibility audit (axe DevTools)
- Manual testing on all devices

**Exit Criteria:**
- Lighthouse Performance 90+
- Lighthouse Accessibility 95+
- All animations under 400ms
- No layout shift on font load
- Keyboard navigation works on all interactive elements
- Screen reader testing completed

---

### Phase 10: Security
**Deliverables:**
- Security headers in `next.config.ts`
- CSP (Content Security Policy) configured
- Form input sanitization review
- Rate limiting verified on backend
- Environment variables audit
- Pre-launch checklist completed (CLAUDE.md section 11)

**Exit Criteria:**
- No secrets in git history
- All `[[ADD:]]` placeholders replaced or removed
- CORS configured for production domain
- Contact form has CAPTCHA (or rate limiting)
- Security scan with npm audit
- Production environment variables set in Vercel

---

## Key Success Metrics

### Technical Metrics
- **Build Time:** < 2 minutes
- **Bundle Size:** < 200 KB (gzipped)
- **Lighthouse Performance:** 90+
- **Lighthouse Accessibility:** 95+
- **Type Coverage:** 100% (strict TypeScript)
- **Linter Errors:** 0

### Content Metrics
- **Placeholder Count:** 0 by launch
- **Real Work Items:** Minimum 2 (can be "Internal Build")
- **Real Testimonials:** Minimum 1 (or section hidden)
- **Blog Posts:** Optional for v1

### User Experience Metrics
- **Time to Interactive:** < 3s
- **First Contentful Paint:** < 1.5s
- **Mobile Usability:** 100% (Google Search Console)

---

## Competitive Advantages

This implementation differentiates Code Voyagers from competitors through:

1. **Radical Honesty:**
   - No fake testimonials or client logos
   - `[[ADD:]]` placeholders make missing data searchable
   - Demo projects clearly marked with badges
   - Competitors use stock photos and fake reviews

2. **Technical Excellence:**
   - Next.js 15 (latest) with App Router for SEO and performance
   - TypeScript strict mode catches errors early
   - Type-safe content files (no CMS complexity for v1)
   - Competitors use outdated frameworks or WordPress

3. **Design Clarity:**
   - Bold black/white system inspired by OBSADO and Immersive Garden
   - No unnecessary animations (hero loads instantly)
   - Design tokens prevent magic values
   - Competitors overuse gradients and decorative elements

4. **Maintainability:**
   - Single source of truth for each fact (content files)
   - AI Foundation System prevents context loss across sessions
   - Comprehensive documentation (AI_CONTEXT, ROADMAP, LEDGER, CLAUDE.md)
   - Competitors have inconsistent messaging and poor documentation

5. **AI-First Workflow:**
   - Designed to be built collaboratively with AI agents
   - Mandatory planning governance prevents wasted work
   - Session boot/close-out procedures ensure continuity
   - Competitors still rely on manual development processes

---

## Milestones

| Milestone | Target Date | Description | Status |
|-----------|-------------|-------------|--------|
| M1: Foundation Complete | Nov 15, 2026 | Phase 1 complete - types, content files, AI system | 🔄 In Progress |
| M2: Visual Identity | Nov 18, 2026 | Phase 2-3 complete - design system, layout | ⏳ Pending |
| M3: Homepage Live | Nov 22, 2026 | Phase 4-6 complete - full homepage functional | ⏳ Pending |
| M4: Full Site | Nov 27, 2026 | Phase 7-8 complete - all pages, blog, SEO | ⏳ Pending |
| M5: Production Ready | Nov 30, 2026 | Phase 9-10 complete - polished, secure, launched | ⏳ Pending |

---

## Blockers & Risks

### Current Blockers
None at this time.

### Potential Risks
1. **Real Content Availability:**
   - **Risk:** Real client work, testimonials, and contact info may not be available by launch
   - **Mitigation:** Use "Internal Build" demos, hide empty sections, use `[[ADD:]]` placeholders
   - **Severity:** Medium

2. **Backend Integration:**
   - **Risk:** Backend CORS or API changes could break frontend
   - **Mitigation:** Test contact form thoroughly, version API contracts
   - **Severity:** Low

3. **Package Manager Confusion:**
   - **Risk:** CLAUDE.md says pnpm but project uses npm
   - **Mitigation:** Document decision to use npm in SYSTEM_LEDGER, update CLAUDE.md in future
   - **Severity:** Low

4. **Scope Creep:**
   - **Risk:** Adding features beyond 10-phase plan
   - **Mitigation:** Strict adherence to roadmap, user approval required for additions
   - **Severity:** Medium

---

## Change Log

| Date | Phase | Change | Reason |
|------|-------|--------|--------|
| Nov 13, 2026 | 1 | Added AI Foundation System files to Phase 1 deliverables | User requested Universal AI Agent Master Prompt implementation |
| Nov 13, 2026 | 1 | PROJECT_ROADMAP.md created | Initialize roadmap tracking |

---

## Notes

- This roadmap is a **living document**. Update it at the end of every work session.
- Status changes (⏳ → 🔴 → ✅) must be logged in Change Log.
- New phases or significant scope changes require user approval.
- Each phase's exit criteria must be verified before moving to next phase.

---

**Related Documentation:**
- [AI_CONTEXT.md](./AI_CONTEXT.md) - Project constitution and strict rules
- [SYSTEM_LEDGER.md](./SYSTEM_LEDGER.md) - File-level changes and current state
- [CLAUDE.md](./CLAUDE.md) - Detailed project brief and specifications

---

**END OF PROJECT_ROADMAP.md**
