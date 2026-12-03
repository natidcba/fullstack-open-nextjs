# Full Stack Open — Next.js exercises

A blog application built with Next.js App Router for the University of Helsinki Full Stack Open Next.js course.

## Implemented so far

- Exercises 1–6: shared navigation, blog list, create blog with a Server Action, individual blog pages, likes, descending likes sorting, and title search through URL search parameters.
- Exercise 7: deployment preparation is pending.
- Exercises 8 onward: PostgreSQL, Drizzle ORM, authentication, reading list, API routes, and end-to-end tests are pending.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current storage note

The blog data is currently stored in a temporary in-memory module for exercises 1–7. Exercise 8 will replace it with PostgreSQL and Drizzle ORM. In-memory data is not persistent and is not suitable for a production deployment.
