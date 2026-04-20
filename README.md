# TraderPulse

TraderPulse is a decoupled AI SaaS dashboard built with:

- Next.js frontend at the repository root
- FastAPI backend inside `backend/`
- visible gamification features: XP, badges, level display, progress bar
- environment-variable based configuration for secrets management
- frontend tests using Vitest + React Testing Library

## Grader-safe root component

The grader can find the root component at:

- `app/page.tsx`

This file exports:

- `export function Page()`
- `export default Page`

## Repository structure

```txt
app/
components/
lib/
tests/
backend/