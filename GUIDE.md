```markdown
# UP SoComSci Website — Developer & Folder Guide

This guide maps every page, component, JSON file, TypeScript interface, and backend endpoint to its exact folder, and walks you through setting up the project locally.

---

## Prerequisites
Make sure you have the following installed before cloning the repository:

1. **Node.js (v20 LTS or newer)** — Includes `npm` to install dependencies and run the dev server ([nodejs.org](https://nodejs.org/)).
2. **Git** — Required for cloning the repo and managing branches ([git-scm.com](https://git-scm.com/downloads)).
3. **GitHub Access** — Make sure your account has been added to the `socomsci-dev` organization.
4. **Vercel CLI *(Backend Devs Only)*** — Needed to test `/api` endpoints locally alongside the frontend:
   ```bash
   npm install -g vercel
---

## 🚀 Local Setup & Git Workflow

### 1. Clone & Install Dependencies
Open your terminal in VS Code (`Ctrl + ~`) and run:

```bash
git clone [https://github.com/socomsci-dev/socomsci-website.git](https://github.com/socomsci-dev/socomsci-website.git)
cd socomsci-website
npm install

```

### 2. Configure Environment Variables

Copy the example environment file and ask the PM / Backend Lead (`Chloe` or `Hans`) for the local test keys:

```bash
cp .env.example .env

```

*(Never commit `.env` to GitHub—it is already ignored in `.gitignore`.)*

### 3. Run the Development Server

* **Frontend Devs:**
```bash
npm run dev

```


* **Backend Devs (to run both Vite frontend + `/api` serverless endpoints):**
```bash
vercel dev

```



### 4. Branching & Pull Request Rules

* **Never push directly to `staging` or `main`.** Both branches are protected.
* Always create a new branch off **`staging`** before starting work:
```bash
git checkout staging
git pull origin staging
git checkout -b [branch name] (e.g. frontend or backend/page or component or something else/your-task-name)

```


* When finished, push your branch and open a **Pull Request targeting `staging**` (not `main`).
```bash
git add .
git commit -m "short description of changes"
git push -u origin [your branch name]

```


* PRs require approval from at least one designated reviewer (`Chloe`, `Hans`, `Joy`, or `Neil`).

---

## 📁 Folder Structure

```text
socomsci-website/
├── api/                  # Backend Serverless Endpoints (Hono + Zod + Vercel)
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
└── package.json          # Shared dependencies & scripts

```

---

## 🧭 Directory Ownership

> **Quick Rule:** **Frontend** touches `src/pages/`, `src/components/`, and `src/data/`. **Backend** touches `api/`. **Both** share `src/types/`.

### 1. `src/pages/` — Full Page Views (Phase 2)

* **`Home.tsx`** *(Assigned: Butch; Steph for partner logo grid)* — Dynamic Hero section with `.lottie` mascot, tagline and description, quick stats (`30 Years of Service`, Active Members, Alumni), Primary CTA (`/our-work`), Secondary CTA (`/contact`), Featured Highlights spotlight card, and categorized Partner Logo Grid (Steph).
* **`About.tsx`** *(Assigned: Steph)* — Organization summary, Vision, Mission, Core Values.
* **`Community.tsx`** *(Assigned: Andrea)* — Gallery pics of members (kickoff & *akwe* highlights), Officers Grid, Advisers, Alumni Section, and a **"Join Our Community"** button linked directly to the official membership Google Form.
* **`OurWork.tsx`** *(Assigned: Paul)* — Filterable/sortable showcase grouped by year covering Tech Week, Seminars & Workshops, Competitions, and Projects (with "Coming Soon" mascot empty state), plus the Event Registration Form linked to `<EventCard>`.
* **`Contact.tsx`** *(Assigned: Sophia)* — Contact form with Turnstile CAPTCHA, official email, UP Manila address, and social media links.

### 2. `src/components/` — Reusable UI Components (Phase 1)

Build modular `.tsx` components here before assembling pages:

* **Layout & Navigation *(Steph)***:
* `Navbar.tsx` (with mobile drawer)
* `Footer.tsx` (includes links to contact)
* Responsive layout container
* `PageHeader.tsx` (3-color brand bar + `"SOCIETY OF COMPUTER SCIENTISTS"` eyebrow + page title)
* `PartnerLogoGrid.tsx`


* **Hero & Brand Elements *(Butch)***:
* `HeroSection.tsx` (integrating `@dotlottie/react-player` mascot)
* `Button.tsx` (Primary & Secondary CTA variants)
* `ComingSoonCard.tsx` (mascot empty state for upcoming projects/events)


* **People & Community Cards *(Andrea)***:
* `MemberGalleryCard.tsx` (kickoff, *akwe*, community highlights)
* `OfficerCard.tsx` (photo, name, role)
* `AdviserCard.tsx` (photo, name, title)
* `AlumniTestimonyCard.tsx` (photo, quote, achievements)


* **Work, Filters & Event Cards *(Paul)***:
* `EventCard.tsx` (with `variant` prop: `compact` | `wide`, poster, tag, date, description, register button)
* `ProjectCard.tsx`
* `CategoryTabs.tsx`
* `YearDropDown.tsx`
* `EventRegistrationForm.tsx` *(Note: `SearchBar.tsx` and `TagFilter.tsx` are deferred until more projects are added)*


* **Form Controls & Feedback *(Sophia)***:
* `InputField.tsx` (name, email, text inputs)
* `TextArea.tsx` (message fields)
* `FormStatusBanner.tsx` (loading spinners, error alerts, submission success modal)



### 3. `src/data/` — Static JSON Content

Structured `.json` files finalized by ExeComm & Marketing:

* **`siteConfig.json`** — External URLs including the official Become a Member Google Form link and social media links.
* **`officers.json`** — Executive Committee & officer names, roles, committees, and `.webp` photo paths.
* **`advisers.json`** — Senior & Junior Adviser names, designations, messages, and `.webp` photo paths.
* **`alumni.json`** — Alumni names, batches/roles, testimonies, and `.webp` photo paths.
* **`partners.json`** — Partner names, logos (`.svg`/`.webp`), links, and category (`industry` | `community` | `sponsor`).
* **`events.json`** — Tech Week & seminar entries grouped by year, tags, dates, descriptions, key takeaways, and registration open/close status.
* **`projects.json`** — Member/officer web apps, games, and upcoming collaboration placeholders.

### 4. `src/types/` — Shared TypeScript Blueprints

TypeScript interfaces (`.ts`) imported by both `src/` and `api/` so frontend forms and backend validators never drift out of sync:

* **`content.ts`** — `Officer`, `Adviser`, `AlumnusTestimony`, `Partner`, `OrgEvent`, `OrgProject`, `SiteConfig`.
* **`forms.ts`** — `ContactFormPayload` and `EventRegistrationPayload`.
* **`api.ts`** — Standard `ApiSuccessResponse<T>` and `ApiErrorResponse` shapes.

### 5. `api/` — Backend Serverless Endpoints (Hono + Zod)

Vercel automatically exposes files in `api/` as serverless routes under `/api/*`. Every public form endpoint enforces **CORS allowlist (`upsocomsci.org`)**, **Cloudflare Turnstile + rate limiting**, and **Zod input validation/sanitization**:

* **`api/contact.ts`** *(Jedric & Hans)* — Validates Contact Us submissions, applies input sanitization and rate limiting/Turnstile checks, and sends formatted emails via Resend with `reply-to` headers to `upsocomsci.mla@gmail.com`.
* **`api/events.ts`** *(Chloe & Philip)*:
* **Chloe:** Owns Supabase PostgreSQL tables (`events` & `registrations`) with write-only Row-Level Security alongside Hans, Hono + Zod input validation, server-clock event open/close deadline enforcement, duplicate registration blocking (`event_id` + email/student ID), and unique reference ID generation.
* **Philip:** Owns post-registration automation triggered after Chloe's database insert succeeds—sending instant confirmation emails via Resend (with event details and the generated reference ID) and syncing registrant records to Google Sheets for event organizers.



---

## Asset Export Guidelines (UI/UX Handoff)

* **Icons, Logos & Vector Graphics:** Export as `.svg`
* **Mascot Animations:** Export as `.lottie` (rendered via `@dotlottie/react-player`)
* **Photos (Officers, Advisers, Alumni, Events):** Export as optimized `.webp` inside `public/images/`

```

```