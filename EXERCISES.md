# Exercise-by-exercise progress

This checklist tracks implementation separately from runtime verification. A feature is not marked as passed until the official Playwright checks and production build have been run successfully.

| Exercise | Requirement | Implementation status | Verification |
|---|---|---|---|
| 1 | Blog list, home/blog navigation, blog fields | Implemented; initial static version is preserved in Git history and final app uses the database | Pending |
| 2 | New blog form, Server Action, redirect, production revalidation | Implemented with Server Action and revalidation | Pending |
| 3 | Dynamic blog detail page | Implemented at `/blogs/[id]` | Pending |
| 4 | Like action with hidden blog id | Implemented with atomic database increment | Pending |
| 5 | Sort by likes descending | Implemented in the database query | Pending |
| 6 | URL-based title search | Implemented with `/blogs?filter=...` and server search params | Pending |
| 7 | Deploy to Vercel | Vercel project linked; production build reached READY | Database-backed routes still need the Neon connection |
| 8 | PostgreSQL and Drizzle blogs table | Drizzle schema, config, and initial migration added | Neon connection and migration run pending |
| 9 | Users table, blog owner foreign key, users list | Implemented | Pending |
| 10 | Username-based user page with one relational query | Implemented at `/users/[username]` using Drizzle relations | Pending |
| 11 | Login with hashed passwords | NextAuth credentials provider and bcrypt verification implemented | Pending |
| 12 | User registration | Registration Server Action and navigation implemented | Pending |
| 13 | Blog form validation | Server Action validation implemented with React `useActionState` | Pending |
| 14 | Preserve form values after validation errors | Implemented in blog form state | Pending |
| 15 | Registration validation and duplicate username handling | Implemented in registration Server Action | Pending |
| 16 | Notifications with context and auto-dismiss | Notification context/provider implemented | Pending |
| 17 | Application styling | Tailwind toolchain and responsive application styles added | Pending |
| 18 | Protected profile and API token | Protected `/me` page and token generation implemented | Pending |
| 19 | Bearer-token profile API | `GET /api/me` implemented | Pending |
| 20 | Reading list and automatically save own blogs | Reading-list schema and actions implemented | Pending |
| 21 | Read/unread reading list | Mark-as-read action and separate sections implemented | Pending |
| 22 | Markdown/MDX homepage | MDX configured and homepage content added | Pending |
| 23 | Test reset and user-creation APIs | Non-production-only API routes implemented | Pending |
| 24 | Official Playwright tests and GitHub Actions | Official test files and workflow added | Database secrets and test run pending |
| 25 | Public submission repository | Public repository available | Final official submission check pending |

## External setup still required

- A Neon PostgreSQL connection string for local development, Vercel, and GitHub Actions.
- GitHub Actions secrets: `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL`.
- Run the migration, production build, and full Playwright suite; resolve any failures before submission.
