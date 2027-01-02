# UP SoComSci Website — Developer & Folder Guide

This guide maps every page, component, JSON file, TypeScript interface, and backend endpoint to its exact folder, and walks you through setting up the project locally.

---

## Tech Stack & Prerequisites
Make sure you have the following installed (and note the core frontend stack) before cloning the repository:

1. **Node.js (v20 LTS or newer)** — Includes `npm` to install dependencies and run the dev server ([nodejs.org](https://nodejs.org/)).
2. **Git** — Required for cloning the repo and managing branches ([git-scm.com](https://git-scm.com/downloads)).
3. **GitHub Access** — Make sure your account has been added to the `socomsci-dev` organization.
4. **React + Tailwind CSS *(Core Frontend Stack)*** — Installed automatically via `npm install`, no separate manual setup needed. We use **React** (with TypeScript & Vite) for UI and **Tailwind CSS** for styling, with our live theme tokens pre-configured in the repo.
5. **Vercel CLI *(Backend Devs Only)*** — Needed to test `/api` endpoints locally alongside the frontend:
   ```bash
   npm install -g vercel
   ```

---

## 🚀 Local Setup & Git Workflow

### 1. Clone & Install Dependencies
Open your terminal in VS Code (`Ctrl + ~`) and run:

```bash
git clone https://github.com/socomsci-dev/socomsci-website.git
cd socomsci-website
npm install
```

### 2. Configure Environment Variables
*(Frontend-only devs can skip this step—only Backend devs and whoever integrates the Contact Us form need a `.env` file.)*

Copy the example environment file and ask the PM / Backend Lead (`Chloe` or `Hans`) for the local test keys:

```bash
cp .env.example .env
```

*(Never commit `.env` to GitHub—it is already ignored in `.gitignore`.)*

### 3. Run the Development Server
- **Frontend Devs:**
  ```bash
  npm run dev
  ```
- **Backend Devs (to run both Vite frontend + `/api` serverless endpoints):**
  ```bash
  vercel dev
  ```

### 4. Branching & Pull Request Rules
- **Never push directly to `staging` or `main`.** Both branches are protected.
- Always create a new branch off **`staging`** before starting work:
  ```bash
  git checkout staging
  git pull origin staging
  git checkout -b your-branch-name
  ```
  *(Naming convention example: `frontend/navbar`, `backend/contact-api`)*
- When finished, push your branch and open a **Pull Request targeting `staging`** (not `main`):
  ```bash
  git add .
  git commit -m "short description of changes"
  git push -u origin your-branch-name
  ```
- PRs require approval from at least one designated reviewer. It can only be merged if Chloe or Hans approve it for Staging.

### 5. Useful Git Commands for Checking the Branches
```bash
# 1. Update local staging first
git checkout staging
git pull origin staging

# 2. Fetch all remote branches and list them
git fetch origin
git branch -r # Lets you see all the branches currently on GitHub so you can choose which branch name for the next, #3, although you can skip this if you already know the branch name.

# 3. Switch to the branch you want to review and pull its latest commits
git checkout branch-name
git pull origin branch-name

# 4. (Optional) Merge latest staging into that branch to test together
git merge staging

# 5. Run the project locally
npm run dev
```

### 6. Useful Git Commands for Undoing mistakes
```
git restore <file> # Discards unsaved local edits in a single file
git merge --abort # Cancels an in-progress merge if you hit messy conflicts
```

### 7. If npm run dev complains about a locked Vite progress on port 5173, just run
```
Stop-Process -Id <PID> -Force
npm run dev

```

## 🎨 Design System & Tailwind Config

All brand colors, fonts, spacing, and theme tokens are configured live in **`tailwind.config.js`** *(and/or `src/index.css` if using Tailwind v4)*.

- **Use the configured Tailwind classes directly** instead of hardcoding hex codes or arbitrary pixel values so all components and pages stay consistent with the Figma handoff.
- Check with `Neil` or `Chloe` before modifying any shared theme tokens.

---

## 📁 Folder Structure

```text
socomsci-website/
├── api/                  # Backend Serverless Endpoint (/api/contact only)
├── src/
│   ├── components/       # Reusable UI Components (Phase 1)
│   ├── pages/            # Full Page Views (Phase 2)
│   ├── data/             # Static JSON Content (ExeComm / Marketing copy)
│   ├── types/            # Shared TypeScript Interfaces (Frontend + Backend)
│   ├── App.tsx           # Main app shell & page routing
│   ├── main.tsx          # React entry point
│   └── index.css         # Tailwind CSS entry & theme tokens
├── .env.example          # Template of required environment variables
├── GUIDE.md              # This developer & folder guide
├── package.json          # Shared dependencies & scripts (React, Tailwind, etc.)
└── tailwind.config.js    # Live Tailwind CSS & brand design system config
```

---

## 🧭 Directory Ownership

> **Quick Rule:** **Frontend** touches `src/pages/`, `src/components/`, and `src/data/`. **Backend** touches `api/`. **Both** share `src/types/`.

### 1. `src/pages/` — Full Page Views (Phase 2)

- **`Home.tsx`** *(Assigned: Butch; Steph for partner logo grid which Butch will drop in the Home section)* — Dynamic Hero section with `.lottie` mascot, tagline and description, quick stats (`30 Years of Service`, Active Members, Alumni), Primary & Secondary CTAs, **"Become a Member" section** (toggleable Google Form button driven by `siteConfig.json`), Featured Highlights spotlight, and categorized Partner Logo Grid (Steph).
- **`About.tsx`** *(Assigned: Steph)* — Organization summary, Vision, Mission, Core Values.
- **`Community.tsx`** *(Assigned: Andrea)* — Tabbed view for Officers (Triumvirate, VPs, Board Members), Advisers, and Alumni testimonies, plus member gallery pics (kickoff & *akwe* highlights).
- **`OurWork.tsx`** *(Assigned: Paul)* — Filterable/sortable showcase grouped by year covering Tech Week, Seminars & Workshops, Competitions, and Projects (with "Coming Soon" mascot empty state). Each `<EventCard>` Register button links directly to the event's external Google Form (`target="_blank" rel="noopener noreferrer"`). *(Search bar and Tag filter are deferred for v1.)*
- **`Contact.tsx`** *(Assigned: Sophia)* — Contact form with Turnstile CAPTCHA, official email, UP Manila address, and social media links.

### 2. `src/components/` — Reusable UI Components (Phase 1)

Build modular `.tsx` components here before assembling pages:

- **Layout & Navigation *(Steph)***:
  - `Navbar.tsx` (with mobile drawer and toggleable **"Join Us"** membership button)
  - `Footer.tsx` (includes links to contact)
  - Responsive layout container
  - `PageHeader.tsx` (3-color brand bar + `"SOCIETY OF COMPUTER SCIENTISTS"` eyebrow + page title)
  - `PartnerLogoGrid.tsx`
- **Hero & Brand Elements *(Butch)***:
  - `HeroSection.tsx` (integrating `@dotlottie/react-player` mascot)
  - `Button.tsx` (Primary & Secondary CTA variants, including disabled/closed state for membership)
  - `ComingSoonCard.tsx` (mascot empty state for upcoming projects/events)
- **People & Community Cards *(Andrea)***:
  - `MemberGalleryCard.tsx` (kickoff, *akwe*, community highlights)
  - `OfficerCard.tsx` (photo, name, role)
  - `AdviserCard.tsx` (photo, name, title)
  - `AlumniTestimonyCard.tsx` (photo, quote, achievements)
- **Work, Filters & Event Cards *(Paul)***:
  - `EventCard.tsx` (with `variant` prop: `compact` | `wide`, poster, tag, date, description, and external Google Form register link)
  - `ProjectCard.tsx`
  - `CategoryTabs.tsx`
  - `YearDropDown.tsx`
  - *(Note: `SearchBar.tsx`, `TagFilter.tsx`, and custom `EventRegistrationForm.tsx` are not included in v1.)*
- **Form Controls & Feedback *(Sophia)***:
  - `InputField.tsx` (name, email, text inputs)
  - `TextArea.tsx` (message fields)
  - `FormStatusBanner.tsx` (loading spinners, error alerts, submission success modal)

### 3. `src/data/` — Static JSON Content

Structured `.json` files finalized by ExeComm & Marketing:

- **`siteConfig.json`** — External URLs including social media links and membership settings: `isMembershipOpen` (`true` | `false`), `membershipFormUrl`, and `membershipClosedLabel` (e.g., `"Applications Open Soon"`).
- **`officers.json`** — Executive Committee & officer names, roles, committees, and `.webp` photo paths.
- **`advisers.json`** — Senior & Junior Adviser names, designations, messages, and `.webp` photo paths.
- **`alumni.json`** — Alumni names, batches/roles, testimonies, and `.webp` photo paths.
- **`partners.json`** — Partner names, logos (`.svg`/`.webp`), links, and category (`industry` | `community` | `sponsor`).
- **`events.json`** — Tech Week, Seminar, and Competition entries grouped by year, tags, dates, descriptions, `registrationUrl` (Google Form link), and `isOpen` status.
- **`projects.json`** — Member/officer web apps, games, and upcoming collaboration placeholders.

### 4. `src/types/` — Shared TypeScript Blueprints

TypeScript interfaces (`.ts`) imported by both `src/` and `api/` so frontend forms and backend validators never drift out of sync:

- **`content.ts`** — `Officer`, `Adviser`, `AlumnusTestimony`, `Partner`, `OrgEvent`, `OrgProject`, `SiteConfig`.
- **`forms.ts`** — `ContactFormPayload`.
- **`api.ts`** — Standard `ApiSuccessResponse<T>` and `ApiErrorResponse` shapes.

### 5. `api/` — Backend Serverless Endpoint (Hono + Zod)

Vercel automatically exposes files in `api/` as serverless routes under `/api/*`. In v1, the backend handles only the Contact Us form and enforces **CORS allowlist (`upsocomsci.org`)**, **Cloudflare Turnstile + rate limiting**, and **Zod input validation/sanitization**:

- **`api/contact.ts`** *(Jedric & Hans)* — Validates Contact Us submissions, applies input sanitization and rate limiting/Turnstile checks, and sends formatted emails via Resend with `reply-to` headers to `upsocomsci.mla@gmail.com`.

*(Note: Event registration and membership applications use external Google Forms for v1; no database/Supabase is required.)*

---

## Asset Export Guidelines (UI/UX Handoff)

- **Icons, Logos & Vector Graphics:** Export as `.svg`
- **Mascot Animations:** Export as `.lottie` (rendered via `@dotlottie/react-player`)
- **Photos (Officers, Advisers, Alumni, Events):** Export as optimized `.webp` inside `public/images/`
