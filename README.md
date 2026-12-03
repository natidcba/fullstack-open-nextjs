# Full Stack Open — Next.js exercises

A blog application built with Next.js App Router for the University of Helsinki Full Stack Open Next.js course.

## Exercises

- Exercises 1–6: blog list, creation with Server Actions, detail pages, likes, sorting, and title filtering.
- Exercise 7: Vercel deployment.
- Exercises 8–10: PostgreSQL/Drizzle, users, blog ownership, and user pages.
- Exercises 11–15: credentials authentication, registration, password hashing, and form validation.
- Exercises 16–17: notification context and responsive styling.
- Exercises 18–19: protected profile, API token generation, and bearer-token API.
- Exercises 20–21: reading list and read/unread actions.
- Exercise 22: MDX homepage.
- Exercises 23–24: non-production test APIs and the official Playwright test suite.
- Exercise 25: public submission repository.

See [EXERCISES.md](./EXERCISES.md) for the exercise-by-exercise implementation and verification notes.

## Latest verification — 3 December 2026

- The official course test files from [fullstack-hy2020/next-js-tests](https://github.com/fullstack-hy2020/next-js-tests) are in this repository.
- GitHub Actions Playwright run: **28 tests passed**.
- GitHub Actions Next.js validation/build: **passed**.
- Production deployment: **READY**.
- Live smoke checks returned HTTP 200 for `/`, `/blogs`, `/users`, `/login`, and `/register`.
- CI uses the isolated Neon branch `github-actions-test`; automated reset tests do not target production data.

Links:
- [Live application](https://fullstack-open-nextjs-git-main-natidcba-8263.vercel.app)
- [Latest production deployment](https://fullstack-open-nextjs-oy1kq61uv-natidcba-8263.vercel.app)
- [GitHub repository](https://github.com/natidcba/fullstack-open-nextjs)
- [GitHub Actions](https://github.com/natidcba/fullstack-open-nextjs/actions)
- [Exercise tracker](https://github.com/natidcba/fullstack-open-nextjs/blob/main/EXERCISES.md)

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

The repository secret `DATABASE_URL` is configured for the dedicated Neon branch named `github-actions-test`. Do not replace it with the production database: the test suite resets its database. The workflow generates a temporary `NEXTAUTH_SECRET` and sets `NEXTAUTH_URL=http://localhost:3000`.

Never commit `.env.local`, `.env.test`, or real credentials.
