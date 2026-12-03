# Full Stack Open — Next.js exercises

A blog application built with Next.js App Router for the University of Helsinki Full Stack Open Next.js course.

## Implementation

- Exercises 1–6: blog list, create form and Server Action, dynamic blog details, likes, descending likes sort, and URL-based title search.
- Exercise 7: Vercel deployment configured for this repository.
- Exercises 8–10: PostgreSQL/Drizzle schema, blogs and users tables, user directory, and relational user detail pages.
- Exercises 11–15: credentials authentication, registration, password hashing, and form validation.
- Exercises 16–17: notification context and responsive application styling.
- Exercises 18–19: user profile, API token generation, and bearer-token API.
- Exercises 20–21: reading list and read/unread actions.
- Exercise 22: MDX homepage.
- Exercises 23–24: non-production test APIs and Playwright test setup.
- Exercise 25: public repository for submission.

## Deployment and database status

- Neon production database created and initial schema applied.
- The `users`, `blogs`, and `reading_list` tables have been verified in Neon.
- Vercel environment variables have been configured for production, preview, and development.
- GitHub Actions build workflow completed successfully.
- The latest production redeployment compiled and generated the app routes successfully; final deployment status should be checked in Vercel.
- The end-to-end Playwright suite has not passed yet. Its GitHub Actions workflow requires one repository secret: `DATABASE_URL` pointing to the dedicated `github-actions-test` Neon branch.

## Local setup

1. Install Node.js 22 or later LTS.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL` to a PostgreSQL connection string.
4. Set a long random `NEXTAUTH_SECRET`.
5. Install dependencies, apply the Drizzle migration, and start the app:

```bash
npm install
npm run db:migrate
npm run dev
```

Open http://localhost:3000.

## End-to-end tests

```bash
npx playwright install
npm run test:e2e
```

### GitHub Actions

Add one repository secret under Settings → Secrets and variables → Actions:

- `DATABASE_URL`: the connection string for the dedicated Neon branch named `github-actions-test` (do not use the production database; the test suite resets its database).

The workflow generates a temporary `NEXTAUTH_SECRET` and uses `http://localhost:3000` for `NEXTAUTH_URL`, so no other GitHub secrets are required. After adding `DATABASE_URL`, rerun the End-to-End Tests workflow.

Never commit `.env.local`, `.env.test`, or real credentials.