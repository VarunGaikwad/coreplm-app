# CorePLM App — agent instructions

## Overview
Single-page PLM workbench (React 19 + TypeScript + Vite 8 + Tailwind CSS 4) modeled on Siemens Teamcenter Active Workspace. Hash-routed views: home, detail, bom, catalog, compare, locks. Reference HTML sticker sheets live in `stitch_reference/`; generated screenshots live in `screenshots/` (gitignored).

## Commands (run at repo root)
- `npm install` — install dependencies (node_modules present; do not re-run unless lockfile changes).
- `npm run dev` — start Vite dev server (port 5173).
- `npm run build` — `tsc -b && vite build` (typecheck + bundle to `dist/`). **Verified passing.**
- `npm run lint` — `oxlint` (no `src/` issues; only pre-existing `node_modules` warnings). **Verified passing.**
- `npm run preview` — serve `dist/` locally.
- No test script or test files exist; do not invent test commands.

## Architecture
- Entry: `index.html` → `src/main.tsx` (`createRoot` + `<StrictMode>`) → `src/App.tsx`.
- `App` wraps views in `NavigationProvider` (`src/context/NavigationContext.ts`) using `window.location.hash` routing; `useNavigation()` exposes `currentView` + `navigate(view)`.
- Views barrel: `src/views/index.ts` — `HomeView`, `ItemDetailView`, `BOMWorkspace`, `ItemCatalogView`, `BOMCompareView`, `LocksAuditView`.
- Shared UI barrel: `src/components/ui/index.ts` (Button, Icon, Input, Modal/FormModal/AlertModal, Table, Tabs, Badge/StatusBadge/DiffBadge). Workspace barrel: `src/components/workspace/index.ts`. Layout barrel: `src/components/layout/index.ts` (Header, IconRail, CommandStrip/ObjectTitleBar).
- Data: `src/data/initialData.ts` (catalog, BOM rows, lock rows, diff rows, revisions). Types: `src/types/index.ts`. Helpers: `src/utils/helpers.ts`.
- Styling: Tailwind v4 via `@import "tailwindcss"` in `src/index.css`; `@theme` design tokens (Teamcenter teal palette, 2px radii, Inter + IBM Plex Mono, tabular-nums for part numbers). Material Symbols icons used via `<span class="material-symbols-outlined">`.
- Modals use native `<dialog>`; no backend — all state is in-memory React state.

## Conventions
- TypeScript strict/bundler mode; `verbatimModuleSyntax`, `noUnusedLocals/Parameters` — import types with `import type`, no unused imports/vars.
- React 19: refs as normal props, no `forwardRef` in new code, no `defaultProps`, JSX without `import React`.
- Do not construct Tailwind class names dynamically; write full literal classes.
- Status chips via `StatusBadge` from `src/components/ui/Badge.tsx`; part numbers/revisions in `font-mono tabular-nums`.
- New views must be added to `src/views/index.ts`, `App.tsx` switch, `NavigationContext.ViewType`, and the `IconRail` view union.

## Gotchas
- `dist/`, `node_modules/`, `screenshots/`, `.env*`, IDE/OS files are gitignored.
- `tsconfig.app.json` has no `outDir` (`noEmit`); build output only from Vite.
- `screenshot.js`/`screenshot.mjs` use Puppeteer to render `stitch_reference/` HTML — not part of the app build.
- No `.env.example`; no `VITE_` variables used. Do not add secrets to `import.meta.env`.

## Verification limits
`npm run test` does not exist and was not run. Commands marked verified were executed successfully; all others are config-supported but not executed.
