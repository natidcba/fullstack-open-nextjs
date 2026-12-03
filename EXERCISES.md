# Exercise-by-exercise progress

This checklist separates implementation from verification. The repository contains the application work for Exercises 1–25, but the full Playwright suite has not passed yet.

| Exercise | Requirement | Implementation status | Verification |
|---|---|---|---|
| 1 | Blog list and navigation | Implemented | Pending E2E |
| 2 | New blog form, Server Action, redirect, revalidation | Implemented | Pending E2E |
| 3 | Dynamic blog detail page | Implemented at `/blogs/[id]` | Pending E2E |
| 4 | Like action | Implemented with database increment | Pending E2E |
| 5 | Sort by likes descending | Implemented in database query | Pending E2E |
| 6 | URL-based title search | Implemented with `/blogs?filter=...` | Pending E2E |
| 7 | Vercel deployment | Project linked and deployed; production build compiled | Latest redeployment status to confirm |
| 8 | PostgreSQL and Drizzle blogs table | Schema and migration applied to Neon production and test branch | Tables verified |
| 9 | Users table, blog owner relation, users list | Implemented; schema migrated | Pending E2E |
| 10 | Username-based user page | Implemented at `/users/[username]` | Pending E2E |
| 11 | Login with hashed passwords | NextAuth credentials and bcrypt verification implemented | Pending E2E |
| 12 | User registration | Registration Server Action implemented | Pending E2E |
| 13 | Blog form validation | Server Action validation implemented | Pending E2E |
| 14 | Preserve form values after validation errors | Implemented | Pending E2E |
| 15 | Registration validation | Implemented, including duplicate username handling | Pending E2E |
| 16 | Notifications with context and auto-dismiss | Implemented | Pending E2E |
| 17 | Application styling | Tailwind and responsive styles implemented | Production build compiled |
| 18 | Protected profile and API token | Protected `/me` page and token generation implemented | Pending E2E |
| 19 | Bearer-token profile API | `GET /api/me` implemented | Pending E2E |
| 20 | Reading list | Schema and actions implemented | Pending E2E |
| 21 | Read/unread reading list | Mark-as-read action and separate sections implemented | Pending E2E |
| 22 | Markdown/MDX homepage | MDX configured and homepage content added | Production build compiled |
| 23 | Test reset and user-creation APIs | Non-production-only endpoints implemented | Pending E2E |
| 24 | Official Playwright tests and GitHub Actions | Test suite and CI workflow configured; CI now needs only `DATABASE_URL` | Pending test run |
| 25 | Public submission repository | Public GitHub repository available | Final course submission not confirmed |

## External setup and verification

- Neon production project: created; `users`, `blogs`, and `reading_list` tables verified.
- Neon test branch: `github-actions-test`, created separately so automated reset tests do not touch production data; schema applied.
- Vercel: `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL` configured for production, preview, and development.
- GitHub build workflow: successful on the current main commit.
- GitHub Actions E2E workflow: add one repository secret named `DATABASE_URL` with the connection string for the Neon `github-actions-test` branch, then rerun the workflow.
- The E2E workflow generates a temporary `NEXTAUTH_SECRET` and uses `http://localhost:3000` for `NEXTAUTH_URL`.
- Do not use the production database for E2E tests because the reset endpoint clears test data.
- Do not mark the exercise suite as passed until Playwright completes successfully.