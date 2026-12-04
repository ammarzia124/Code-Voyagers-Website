# Code Voyagers — Website

**AI agents and automation studio** based in Lahore, Pakistan, working with clients worldwide.

---

## 📚 Documentation

**For AI agents and developers working on this project:**

- **[AI_CONTEXT.md](./AI_CONTEXT.md)** — Start here (session management, constitution, boot/close-out procedures)
- **[CLAUDE.md](./CLAUDE.md)** — Project brief (identity, design system, tech stack, build rules)
- **[PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md)** — 10-phase build progress tracker
- **[SYSTEM_LEDGER.md](./SYSTEM_LEDGER.md)** — Current state, file ledger, next actions

**Read AI_CONTEXT.md before beginning any work.**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 6+ (local or Atlas)
- npm 9+

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Edit with your MongoDB URI and email credentials
npm run dev           # Starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev           # Starts on http://localhost:3000
```

**Frontend:** http://localhost:3000  
**Backend API:** http://localhost:5000

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 15+ (App Router, Server Components)
- **Language:** TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS 4 (Turbopack)
- **Fonts:** Plus Jakarta Sans (self-hosted)
- **Icons:** lucide-react
- **Animation:** motion (Framer Motion, minimal)

### Backend
- **Framework:** Express 5
- **Database:** MongoDB 6+ (Mongoose 9)
- **Email:** Nodemailer
- **Security:** Helmet, CORS, rate limiting

### Deployment
- **Frontend:** Vercel
- **Backend:** TBD (Render, Railway, or DigitalOcean)
- **Database:** MongoDB Atlas

See [CLAUDE.md](./CLAUDE.md) section 5 for complete tech documentation.

---

## 📋 Common Commands

### Frontend Commands
```bash
cd frontend

npm run dev        # Start development server (port 3000)
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # TypeScript type checking
```

### Backend Commands
```bash
cd backend

npm run dev        # Start development server (port 5000)
npm start          # Start production server
```

### Quality Gates (Run Before Commit)
```bash
cd frontend
npm run lint       # Must pass with 0 errors
npm run typecheck  # Must pass with 0 errors
npm run build      # Must complete successfully
```

---

## 🏗️ Project Structure

```
Code Voyagers Website/
├── AI_CONTEXT.md           # AI agent constitution
├── PROJECT_ROADMAP.md      # Build progress tracker
├── SYSTEM_LEDGER.md        # Living state memory
├── CLAUDE.md               # Project brief
├── frontend/               # Next.js application
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   ├── components/    # React components
│   │   ├── content/       # Type-safe content files
│   │   ├── lib/           # Utilities
│   │   └── types/         # TypeScript types
│   └── public/            # Static assets
├── backend/               # Express API server
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── services/
│   └── server.js
└── database/             # MongoDB models
    ├── models/
    └── seeds/
```

See [CLAUDE.md](./CLAUDE.md) section 6 for detailed folder structure.

---

## 🎯 Build Phases

This project follows a **10-phase build sequence**:

1. ✅ Project Setup (Types, content files, helpers)
2. ⏳ Design System (Tailwind, UI components)
3. ⏳ Layout (Header, Footer, navigation)
4. ⏳ Homepage Part 1 (Hero, Problem, Services)
5. ⏳ Homepage Part 2 (Process, Work, Testimonials)
6. ⏳ Homepage Part 3 (Pricing, FAQ, CTA)
7. ⏳ Inner Pages (Service detail, Contact, About)
8. ⏳ Blog & SEO (Metadata, sitemap)
9. ⏳ Polish (Animations, performance, accessibility)
10. ⏳ Security (Headers, form hardening, pre-launch audit)

See [PROJECT_ROADMAP.md](./PROJECT_ROADMAP.md) for detailed progress tracking.

---

## ✅ The Honesty Rules

**Most Important:** This project follows strict authenticity rules.

- ❌ **Never** invent fake clients, testimonials, or statistics
- ✅ **Always** use `[[ADD: description]]` for unknown facts
- ✅ **Always** hide sections when data is empty (`if (data.length === 0) return null`)
- ✅ **Always** mark demos with `isInternalBuild: true` flag

See [CLAUDE.md](./CLAUDE.md) section 3 for complete honesty rules.

---

## 🔗 Links

- **Website:** [codevoyagers.com](https://codevoyagers.com) (coming soon)
- **Location:** Lahore, Pakistan
- **Services:** AI Agents, Workflow Automation, AI Web Apps, AI Audit

---

## 📝 License

All rights reserved — Code Voyagers © 2026

---

**For detailed implementation guidance, architecture decisions, and AI agent instructions, see [CLAUDE.md](./CLAUDE.md).**
