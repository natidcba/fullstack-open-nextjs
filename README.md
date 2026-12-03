# Full Stack Open — Next.js exercises

A blog application built with Next.js App Router for the University of Helsinki Full Stack Open Next.js course.

## Current implementation

- Exercises 1–6: blog list, create form and Server Action, dynamic blog details, likes, descending likes sort, and URL-based title search.
- Exercise 7: deployment is prepared in the repository but requires connecting this repository to a deployment account.
- Exercises 8–10: PostgreSQL/Drizzle schema, blogs and users tables, user directory, and relational user detail pages.
- Exercises 11–15: credentials authentication, registration, password hashing, and form validation.
- Exercises 16–17: notification context and responsive application styling.
- Exercises 18–19: user profile, API token generation, and bearer-token API.
- Exercises 20–21: reading list, automatic saving of a user's own blogs, and mark-as-read action.
- Exercise 22: static homepage content rendered from MDX.
- Exercises 23–24: non-production testing API endpoints and official Playwright test setup.
- Exercise 25: repository submission URL.

Implementation is still being completed and has not yet been runtime-tested. Do not treat the exercises as passed until the official test suite has been run successfully.

## Local setup

1. Install Node.js (LTS).
2. Copy `.env.example` to `.env.local`.
3. Create a PostgreSQL database and set its connection string as `DATABASE_URL`.
4. Set a long random `NEXTAUTH_SECRET`.
5. Install dependencies and apply the Drizzle migration:

```bash
npm install
npm run db:migrate
npm run dev
```

Open http://localhost:3000.

## End-to-end tests

The official test suite is configured with Playwright:

```bash
npx playwright install
npm run test:e2e
```

For GitHub Actions, add these repository secrets under Settings → Secrets and variables → Actions:

- `DATABASE_URL`: a dedicated test PostgreSQL database URL
- `NEXTAUTH_SECRET`: a long random secret
- `NEXTAUTH_URL`: `http://localhost:3000`

Never commit `.env.local`, `.env.test`, or real credentials.
