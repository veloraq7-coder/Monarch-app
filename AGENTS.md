# Project Conventions (Read before every task)

## What this project is
Project: MONARCH
MONARCH is a behavioral evolution system designed to forge discipline, execution, mental resilience, and real-world growth through adaptive challenges, psychological conditioning, and progression mechanics. It is built for individuals who want to eliminate hesitation, overcome weakness, and systematically evolve into a stronger version of themselves.


## Tech Stack
- Frontend: React 18, functional components only
- Backend: Firebase (Auth + Firestore + Hosting) — NO custom backend server
- Styling: Tailwind CSS
- Testing: Jest + React Testing Library

## Critical File Boundaries
STRICT RULE: Each agent works ONLY in its assigned directory.

| Agent | Allowed Files |
|---|---|
| api-writer | src/api/*.js only |
| frontend-builder | src/components/*.jsx, src/pages/*.jsx only |
| auth-specialist | src/firebase/auth.js, firebase config only |
| firestore-agent | src/firebase/db.js, Firestore rules only |
| tester | src/tests/*.test.js only |
| refactorer | one explicitly named file only |
| security-agent | READ-ONLY, any file |

## Code Rules
- const/let only (never var)
- Every async function: try/catch
- No hardcoded values — use environment variables or Firebase config
- Comments explain WHY, not what
- Max 25 lines per function — extract if longer

## Firebase Rules
- Auth: use Firebase Auth SDK directly in components
- DB: all Firestore calls go through src/firebase/db.js functions
- Never call Firestore directly from components
- Always use Firestore security rules — never expose raw collections

## Completion Protocol
After EVERY task, the agent MUST:
1. Run relevant tests if they exist: `npm test -- --testPathPattern=[your file]`
2. Update the relevant project-state/*.md file
3. Output: TASK_COMPLETE | FILES: [list] | TESTS: [pass/fail count]
