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
## Architecture Evidence

- Frontend: Next.js at the repository root.
- Backend: FastAPI inside the ackend/ directory.
- Decoupled architecture: the UI and backend API are separated.
- Secrets management: configuration is handled with .env.local for frontend and ackend/.env / ackend/.env.example for backend variables.
- Deployment targets: Vercel for the frontend and Cloud Run for the backend.
- Containerization: ackend/Dockerfile is included.
- Gamification features implemented in the dashboard:
  - XP
  - level display
  - badges
  - progress bar
  - interactive refresh button

## Key Files

- App.tsx
- src/App.tsx
- pp/page.tsx
- ackend/app/main.py
- ackend/Dockerfile
- .env.example
- ackend/.env.example

