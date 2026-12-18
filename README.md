# Waris Azeez | Portfolio

Personal portfolio for Waris Azeez, a Full-Stack Developer and Quality Management Specialist.
Live site: <https://waris-portfolio-five.vercel.app>

## Stack

- Next.js 16 (App Router) and React 19, TypeScript
- MUI and Tailwind CSS 4, styled through shared design tokens (`src/app/styles/styles.tokens.css`)
- React Hook Form and Zod for the contact form, Resend for email delivery
- Vitest for unit tests, ESLint, GitHub Actions CI

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for the contact form |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Sender address (use a verified Resend domain in production) |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical links, sitemap and social previews |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript, no emit |
| `npm test` | Unit tests (Vitest) |
| `npm run check` | Lint, type-check and tests together |

## Project structure

```
src/
  app/            routes, metadata, sitemap, robots, social image, /api/contact
  components/     layout, sections, projects, ui
  data/           site content: experience, projects, tech stack, education, certifications
  hooks/          useTheme, useActiveSection
  lib/            constants, SEO helpers, email, rate limiter, HTML escaping
  providers/      MUI and Emotion setup
public/           images and the downloadable CV
```

## Updating content

All page content lives in `src/data`. Keep `experience.ts` in step with the CV.
Project images live in `public/images/projects`. A test checks that every image path exists.

The "Download CV" menu in the hero offers the four PDFs listed in `CV_DOWNLOADS` (`src/lib/constants.ts`); the files live in `public/files`. Re-copy them from the CV folders whenever a CV changes.

## Contact form protections

The `/api/contact` route validates input with Zod, checks that the request comes from the
same origin, limits payload size, applies an in-memory rate limit per IP, uses a honeypot
field, and HTML-escapes all values before building the email.
The rate limiter is per server instance. For hard limits, back it with a shared store
such as Upstash Redis or add a CAPTCHA.

## Deployment

Deployed on Vercel. Set the environment variables above in the Vercel project settings.
