# Agents

## Cursor Cloud specific instructions

This is a client-side-only React SPA (note-taking app) built with Vite + TypeScript. There is no backend, no database, and no external services required — all data is stored in `localStorage`.

### Running the app

- **Dev server:** `npm run dev` starts Vite on `http://localhost:5173`
- **Login credentials:** hardcoded as `admin` / `123` (client-side only)
- **Build:** `npm run build` (runs `tsc -b && vite build`)
- **Lint:** `npm run lint` (ESLint 9 with typescript-eslint). Note: there is 1 pre-existing lint error (`@typescript-eslint/no-explicit-any` in `EditNotePage.tsx`) and 1 warning (`react-refresh/only-export-components` in `ThemeContext.tsx`).

### Key notes

- No test framework is configured; there are no automated tests to run.
- The UI text is in Vietnamese.
- Package manager is **npm** (lockfile: `package-lock.json`).
