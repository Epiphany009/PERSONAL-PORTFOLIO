# Premium Personal Portfolio

High-end personal website for an AI systems builder and product strategist with an engineering background.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Project Structure

```text
.
|-- .gitignore
|-- eslint.config.mjs
|-- next-env.d.ts
|-- next.config.mjs
|-- package.json
|-- package-lock.json
|-- postcss.config.js
|-- tailwind.config.js
|-- tsconfig.json
|-- README.md
|-- public
|   `-- images
|       |-- IMAGE-SPECS.md
|       |-- hero-photo.jpg
|       |-- profile.jpg
|       |-- project-1.jpg
|       |-- project-2.jpg
|       `-- project-3.jpg
`-- src
    |-- app
    |   |-- api
    |   |   `-- contact
    |   |       `-- route.ts
    |   |-- projects
    |   |   `-- [slug]
    |   |       `-- page.tsx
    |   |-- insights
    |   |   `-- [slug]
    |   |       `-- page.tsx
    |   |-- services
    |   |   `-- [slug]
    |   |       `-- page.tsx
    |   |-- globals.css
    |   |-- layout.tsx
    |   |-- page.tsx
    |   |-- robots.ts
    |   `-- sitemap.ts
    |-- components
    |   |-- animations
    |   |   `-- reveal.tsx
    |   |-- interactive
    |   |   `-- scroll-progress.tsx
    |   |-- sections
    |   |   |-- about.tsx
    |   |   |-- contact.tsx
    |   |   |-- fit.tsx
    |   |   |-- hero.tsx
    |   |   |-- insights.tsx
    |   |   |-- process.tsx
    |   |   |-- projects.tsx
    |   |   `-- services.tsx
    |   |-- ui
    |   |   |-- container.tsx
    |   |   |-- section-heading.tsx
    |   |   `-- service-icon.tsx
    |   |-- site-footer.tsx
    |   `-- site-header.tsx
    `-- lib
        |-- site-content.ts
        |-- site-types.ts
        `-- utils.ts
```

## Image Replacement Workflow

All image slots are wired to static paths under `public/images` and loaded with `next/image`:

- Hero portrait: `public/images/hero-photo.jpg`
- About portrait: `public/images/profile.jpg`
- Project cards and case studies: `public/images/project-1.jpg`, `project-2.jpg`, `project-3.jpg`

To replace visuals, drop new files using the same filenames into `public/images`.
No code changes are required.
For exact dimensions and file rules, use `public/images/IMAGE-SPECS.md`.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables (optional but recommended):

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional email delivery provider selection:
# EMAIL_PROVIDER=resend
# EMAIL_PROVIDER=postmark

# Resend config
# RESEND_API_KEY=re_xxxxxxxxx
# RESEND_FROM_EMAIL=Portfolio <no-reply@yourdomain.com>
# RESEND_TO_EMAIL=you@yourdomain.com

# Postmark config
# POSTMARK_SERVER_TOKEN=xxxxxxxxx
# POSTMARK_FROM_EMAIL=no-reply@yourdomain.com
# POSTMARK_TO_EMAIL=you@yourdomain.com
# POSTMARK_MESSAGE_STREAM=outbound
```

3. Run development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Production Build

```bash
npm run lint
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel environment variables.
4. Deploy.

Vercel auto-detects Next.js and handles build/runtime configuration.

## Notes

- The contact form posts to `POST /api/contact`.
- The API handler validates payloads and sends through Resend/Postmark when configured.
- If provider variables are not set, messages are safely logged server-side.
- If `EMAIL_PROVIDER` is not set, the API tries Resend first and Postmark second.
- Project cards link to individual case studies at `/projects/[slug]`.
- Service cards link to dedicated service pages at `/services/[slug]`.
- Insight cards link to dedicated perspective pages at `/insights/[slug]`.
