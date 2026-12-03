# Exercise-by-exercise progress

The application work for Exercises 1–25 is present in this repository. The official course Playwright suite is included and the latest GitHub Actions run completed with **28/28 tests passing**. The table distinguishes automated coverage from requirements that still need manual review.

| Exercise | Requirement | Implementation status | Verification |
|---|---|---|---|
| 1 | Blog list and navigation | Implemented | Navigation and pages covered by E2E |
| 2 | New blog form and Server Action | Implemented | Blog creation covered by E2E |
| 3 | Dynamic blog detail page | Implemented at `/blogs/[id]` | Detail view covered by E2E |
| 4 | Like action | Implemented | Like count covered; clicking like should be manually rechecked |
| 5 | Sort blogs by likes | Implemented | Not directly asserted by current E2E suite |
| 6 | URL-based title search | Implemented at `/blogs?filter=...` | Filtering covered by E2E |
| 7 | Deploy to Vercel | Deployed | Production READY; live smoke checks passed |
| 8 | PostgreSQL and Drizzle blogs table | Implemented; production and isolated test tables verified | App E2E passed; CI schema-push log contains a primary-key message to review before future schema changes |
| 9 | Users table, blog owner relation, users list | Implemented | User creation and users navigation covered |
| 10 | Username-based user page | Implemented at `/users/[username]` | Not directly asserted by current E2E suite |
| 11 | Login | NextAuth credentials and bcrypt verification | Login and invalid credentials covered |
| 12 | Registration | Registration Server Action | Registration covered |
| 13 | Blog form validation | Server-side validation implemented | Not every validation case directly asserted |
| 14 | Preserve form values after errors | Implemented | Manual recheck recommended |
| 15 | Registration validation | Implemented, including duplicate username handling | Short username and mismatched password covered |
| 16 | Notification context and auto-dismiss | Implemented | Notification visibility covered |
| 17 | Application styling | Tailwind and responsive styles | Production build passed |
| 18 | Protected profile and API token | Implemented at `/me` | Profile and token generation covered |
| 19 | Bearer-token profile API | Implemented at `GET /api/me` | Manual API-token request recommended |
| 20 | Reading list | Implemented | Add/list behavior covered |
| 21 | Read/unread reading list | Implemented | Mark-as-read behavior covered |
| 22 | Markdown/MDX homepage | Implemented | Live homepage returned HTTP 200 |
| 23 | Test reset and user-creation APIs | Implemented; production guarded | Exercised by E2E setup |
| 24 | Official Playwright tests and GitHub Actions | Official course tests installed | **28/28 passed** |
| 25 | Public submission repository | Public GitHub repository | Ready to submit |

## External setup and verification

- Neon production project and isolated `github-actions-test` branch are configured.
- The test branch is separate from production because the reset endpoint clears test data.
- Vercel environment variables are configured for production, preview, and development.
- GitHub Actions `DATABASE_URL` repository secret is configured for the isolated test branch.
- The latest Next.js validation/build workflow passed.
- The latest official Playwright run passed all 28 tests.
- Production deployment is READY; live smoke checks passed for the homepage, blogs, users, login, and registration routes.
- A PostgreSQL primary-key message appears in the Drizzle schema-push output even though the CI job completes successfully and all Playwright tests pass. Review that message before making future schema changes.
- Exercise 25 still requires you to submit the public repository URL through the course submission page. Automated checks cannot submit the course assignment on your behalf.

## Submission

Repository: https://github.com/natidcba/fullstack-open-nextjs
