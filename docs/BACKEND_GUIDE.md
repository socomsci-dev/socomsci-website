# Backend Guide 

This guide covers the backend architecture, security setup, environment variables, local testing, and deployment workflow for `upsocomsci.org`, which is focused strictly on the `api/contact.ts` endpoint, request security, and Vercel/Porkbun hosting.

**NOTE**: Please read first GUIDE.md it covers the overall file structure of the website and many more. This guide will only focus on Backend.

---

## Tech Stack & Prerequisites

Tech Stack:
- Runtime / Framework: Hono (serverless endpoint on Vercel)
- Validation: Zod
- Security: Cloudflare Turnstile + rate limiting + explicit CORS allowlist
- Email Delivery: Resend (targeting upsocomsci.mla@gmail.com)
- Testing: Vitest
- Hosting & Domain: Vercel + Porkbun (upsocomsci.org)

Prerequisites (before you start):
- Node.js 26 LTS (Active LTS) or 24 LTS + npm
- Git and repo access on GitHub
- Vercel CLI (optional, for running serverless functions locally via vercel dev)
- API test client (e.g., curl, Bruno, or Postman) for testing POST /api/contact
- Test keys for Turnstile and Resend (requested from the project manager or backend lead)

---

## Scope & Architecture

As stated in GUIDE.md we will only mostly handle the `contact us` part of the web. Other than that we will also handle the following:

1. Security - This will combine Cloudfare Turnstile to block automated bot spam, rate limiting to prevent repeated Contact Us submissions, Zod validation to reject incomplete or invalid form of data, and an explicit CORS allowlist so only approved origins can enter api/contact.ts

2. Hosting and Domain - For frontend and backend it will be hosted in Vercel and for the domain Porkbun will be used so that the website will be `upsocomsci.org` instead of `upsocomsci.vercel.app`

3. Contact Us -  The Contact Us endpoint (api/contact.ts) uses Hono and Resend to securely validate form submissions and forward them directly to upsocomsci.mla@gmail.com

![Architecture diagram](./architecture.png)<br>
Error 400 `Bad Request`: Invalid form of data
Error 429 `Too Many Requests`: It hit the rate limit

---

## Request & Security Pipeline

1. CORS allowlist - explicit origins ([https://upsocomsci.org](https://upsocomsci.org) and http://localhost:5173)

2. Cloudflare Turnstile verification — blocks automated spam bots.

3. Rate limiting — stops repeated spam floods.

4. Zod validation — rejects invalid submission before calling Resend.

5. Resend email dispatch — sends the formatted message to upsocomsci.mla@gmail.com
- `from`: UP SoComSci <no-reply@upsocomsci.org> (verified in Resend via Porkbun DNS; no real inbox needed (no need to create one or pay for email hosting for no-reply). Use onboarding@resend.dev during local testing).
**NOTE**: Resend only allows you to send emails to the email address tied to your Resend account (so if your Resend account uses your personal Gmail, set `CONTACT_TO_EMAIL` to your personal Gmail while testing locally).
- `to`: Official org email (`CONTACT_TO_EMAIL` env var) refer to .env.template
- `replyTo`: The submitter's email from the form so officers can reply directly.

**NOTE**: Technically, `CORS` isn't required in production because both the frontend and api/contact.ts are served under the same domain/origin ([https://upsocomsci.org](https://upsocomsci.org)), so browsers allow those requests automatically. We still include an explicit CORS allowlist to support local development (Vite -> npm run dev -> http://localhost:5173) and to keep the backend ready for future changes (such as a separate frontend domain or staging subdomain).

---

## Environment Variables

Based on GUIDE.md you need to copy `.env.example` instead it will be changed to `.env.template` since this .env file is the template for the variable keys.

**NOTE**: Ask the project manager or BE lead for your local key for testing. In addition, check from time to time if the template changed.

---

## Local Development and Testing

- `cp .env.template .env` and fill in local keys
- If you want to run endpoints locally you can use postman/curl/bruno or Vitest

---

## Git Branching & Deployment Rules

- **Never push** directly to `staging` or `main` (both are protected)
- **ALWAYS** branch off `staging` choose either of two git commands both works:

`git checkout staging`
`git pull origin staging`
`git checkout -b feat/your-task-name`


or

`git switch staging`
`git pull origin staging`
`git switch -c feat/your-task-name`


