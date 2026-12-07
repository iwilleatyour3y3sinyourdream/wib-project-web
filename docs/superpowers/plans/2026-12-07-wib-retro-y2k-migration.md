# WIB Retro Y2K Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate WIB from duplicated static pages to a tested Next.js + TypeScript UI while preserving the local Node.js + SQLite API and creating an original retro Y2K visual system.

**Architecture:** Next.js App Router owns the browser UI and shared components. The existing Node.js SQLite API remains a separate local service, accessed only through typed client functions. Legacy HTML pages remain temporarily as compatibility fixtures until equivalent Next routes and link tests pass.

**Tech Stack:** Node.js 22.5+, Next.js, React, TypeScript strict mode, CSS custom properties, Node built-in test runner, existing Node `node:sqlite` local API.

**Spec:** `docs/superpowers/specs/2026-12-07-wib-retro-y2k-migration-design.md`

## Global Constraints

- Do not provision Supabase, billing, or Vercel in this plan.
- Preserve `data/wib.sqlite` and `data/uploads/`; they remain untracked.
- Do not fabricate posts, users, activities, photos, statistics, testimonials, or performance/security claims.
- `/akun` is the canonical account route with login, registration, and recovery states.
- `/dokumentasi` shows real activity records only and an honest empty state when none exist.
- Coratcoret and Game are migrated as local features, but are not promoted as hosted/public capabilities.
- All interactive controls require real behavior, keyboard operation, visible focus, and mobile tap targets of at least 44px.
- Non-essential motion must respect `prefers-reduced-motion`.
- Keep the active palette to deep navy, cream, cyan, and one coral/magenta accent.
- Preserve the local API boundary; client components must not import `server/local-store.js`.

## Review Focus

- A narrow mobile viewport must not overflow when the full navigation and retro panels reflow. Add route-shell mobile verification in Task 2.
- A failed or empty local API response must not look like fabricated social content. Add API-client state tests in Task 3.
- Account state transitions must not expose or persist passwords in the browser UI. Add account-state tests in Task 5.
- Paint export must produce a real downloadable image and remain usable when reduced motion is enabled. Add behavior tests in Task 6.
- Game score persistence must not be presented as a global leaderboard without a real backend source. Add score-boundary tests in Task 7.

---

### Task 1: Next.js foundation and compatibility scripts

**Files:**
- Create: `next.config.ts`, `tsconfig.json`, `next-env.d.ts`, `app/layout.tsx`, `app/page.tsx`
- Modify: `package.json`, `.gitignore`
- Test: `test/next-foundation.test.js`

**Interfaces:**
- Produces a Next app that can be built with `npm run build` and started locally without changing the existing SQLite service contract.

- [ ] **Step 1: Write the failing foundation test**

Add tests that assert `package.json` has `dev`, `build`, and `start` scripts, `app/layout.tsx` exists with Indonesian document language, and the Next entry route exists.

- [ ] **Step 2: Run the foundation test**

Run: `node --test test/next-foundation.test.js`
Expected: FAIL because the Next foundation files/scripts do not exist.

- [ ] **Step 3: Add the minimum Next foundation**

Install only `next`, `react`, `react-dom`, `typescript`, `@types/node`, `@types/react`, and `@types/react-dom` if absent. Configure strict TypeScript, add scripts, create the root layout and a minimal Home route. Do not add a UI library.

- [ ] **Step 4: Run the foundation test and build**

Run: `node --test test/next-foundation.test.js && npm run build`
Expected: PASS and a successful Next production build.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json next-env.d.ts app test/next-foundation.test.js .gitignore
git commit -m "feat: add next app foundation"
```

### Task 2: Shared retro shell, tokens, and responsive navigation

**Files:**
- Create: `styles/design-tokens.css`, `app/globals.css`, `components/site-nav/site-nav.tsx`, `components/retro-panel/retro-panel.tsx`, `components/page-intro/page-intro.tsx`, `components/smooth-scroll/smooth-scroll.tsx`, `test/route-shell.test.js`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces `SiteNav`, `RetroPanel`, `PageIntro`, and `SmoothScroll` components.
- `SiteNav` accepts the current pathname and exposes real links to `/`, `/dokumentasi`, `/sosial`, `/coratcoret`, `/game`, and `/akun`.

- [ ] **Step 1: Write the failing shell tests**

Test that the layout references the token stylesheet, each required navigation href exists, every document has landmarks and one h1-compatible page shell, and reduced-motion CSS is present.

- [ ] **Step 2: Run the shell tests**

Run: `node --test test/route-shell.test.js`
Expected: FAIL because shared components and route links do not exist.

- [ ] **Step 3: Implement tokens and shell**

Use deep navy, cream, cyan, and one warm accent. Use a pixel display face only for short headings/labels and a readable system sans for body text. Add visible focus states, pointer cursors, 44px controls, responsive reflow from 320px, a ticker that is not required for comprehension, and reduced-motion overrides. Smooth scrolling must be CSS-first or a small client component without introducing an unnecessary animation dependency.

- [ ] **Step 4: Run shell tests and build**

Run: `node --test test/route-shell.test.js && npm run build`
Expected: PASS and successful build.

- [ ] **Step 5: Commit**

```bash
git add app components styles test/route-shell.test.js
git commit -m "feat: add responsive retro site shell"
```

### Task 3: Typed local API client and data states

**Files:**
- Create: `lib/api-client/types.ts`, `lib/api-client/client.ts`, `components/data-state/data-state.tsx`, `test/api-client.test.js`
- Modify: none unless needed for exports

**Interfaces:**
- `lib/api-client/client.ts` exports typed functions `listPosts(): Promise<Post[]>`, `signIn(input): Promise<SessionResult>`, `signUp(input): Promise<SessionResult>`, `createPost(input): Promise<Post>`, and `exportData(): Promise<unknown>`.
- `DataState` accepts `status: 'loading' | 'empty' | 'error' | 'ready'` and renders honest state copy.

- [ ] **Step 1: Write failing client tests**

Test URL construction against the local API, JSON error conversion, and empty/error/loading state labels. Use a small injected fetch function rather than network mocks that assert only call counts.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test test/api-client.test.js`
Expected: FAIL because typed client and state component do not exist.

- [ ] **Step 3: Implement client and state components**

Keep API base URL configurable with a local default. Match the existing endpoint shapes discovered in `server/local-api.js`. Never place passwords in localStorage or logs. Centralize local defaults such as 5 MB image and 2,000-character caption limits without presenting them as approved production policy.

- [ ] **Step 4: Run client tests and existing suite**

Run: `node --test test/api-client.test.js && npm test`
Expected: PASS with no regressions in existing static, adapter, and local API checks.

- [ ] **Step 5: Commit**

```bash
git add lib components/data-state test/api-client.test.js
git commit -m "feat: add typed local api boundary"
```

### Task 4: Home and Dokumentasi routes

**Files:**
- Create: `app/dokumentasi/page.tsx`, `components/home/welcome-panel.tsx`, `components/documentation/activity-archive.tsx`, `test/content-routes.test.js`
- Modify: `app/page.tsx`

**Interfaces:**
- Home renders the exact welcome message: `Selamat datang di WIB: Waktu Informatika Bersama`.
- Documentation renders verified activity records when supplied, otherwise an empty state with no invented entries.

- [ ] **Step 1: Write failing content-route tests**

Test the welcome copy, `/dokumentasi` route existence, and empty documentation text. Assert no fake statistics or testimonials are present.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test test/content-routes.test.js`
Expected: FAIL because the routes/components are incomplete.

- [ ] **Step 3: Implement Home and Documentation**

Build a varied composition around the real content: welcome headline, information panel, and clearly labeled media placeholders instead of assumed photos. Do not add a visitor counter or fabricated numbers. Documentation should accept an empty activity collection and render the honest empty state.

- [ ] **Step 4: Verify routes and build**

Run: `node --test test/content-routes.test.js && npm run build`
Expected: PASS and successful build.

- [ ] **Step 5: Commit**

```bash
git add app components/home components/documentation test/content-routes.test.js
git commit -m "feat: add home and documentation routes"
```

### Task 5: Social route and single account route

**Files:**
- Create: `app/sosial/page.tsx`, `app/akun/page.tsx`, `components/social/post-feed.tsx`, `components/account/account-panel.tsx`, `test/social-account-routes.test.js`
- Modify: `lib/api-client/client.ts` only if endpoint typing requires it

**Interfaces:**
- Social uses `listPosts()` and renders loading, empty, error, and ready states. Unsupported interactions are not displayed as enabled controls.
- Account has `mode: 'signin' | 'signup' | 'recovery'` state and submits only to real local API capabilities; recovery must visibly state when no backend recovery endpoint exists rather than pretending to send email.

- [ ] **Step 1: Write failing social/account tests**

Test that social has all data states, account has the three modes under `/akun`, no dead account action is rendered, and posts are sourced from the API client rather than hardcoded examples.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test test/social-account-routes.test.js`
Expected: FAIL because routes and components do not exist.

- [ ] **Step 3: Implement Social and Account**

Use real API data only. Keep the current implemented backend scope: signup, signin, post creation/listing/deletion, and export. Do not claim like/view/recovery behavior in the new UI unless the local endpoint exists and is tested. Make auth feedback keyboard-readable and avoid client-side password persistence.

- [ ] **Step 4: Run tests and existing suite**

Run: `node --test test/social-account-routes.test.js && npm test`
Expected: PASS with no existing regressions.

- [ ] **Step 5: Commit**

```bash
git add app components/social components/account lib/api-client test/social-account-routes.test.js
git commit -m "feat: add social and account routes"
```

### Task 6: Coratcoret migration and export boundary

**Files:**
- Create: `app/coratcoret/page.tsx`, `components/paint/paint-canvas.tsx`, `lib/paint/export-image.ts`, `test/paint-route.test.js`
- Modify: `js/paint.js` only if shared behavior must be extracted safely

**Interfaces:**
- `exportCanvasAsPng(canvas: HTMLCanvasElement, filename: string): void` creates a real PNG download.
- Paint exposes draw, undo, clear, and download controls with accessible names and real behavior.

- [ ] **Step 1: Write failing paint tests**

Test route existence, controls, reduced-motion handling, and that export uses `canvas.toDataURL('image/png')` with a download link.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test test/paint-route.test.js`
Expected: FAIL because the Next Paint route and export boundary do not exist.

- [ ] **Step 3: Implement the local canvas feature**

Migrate the existing behavior without adding uploads by default. Use pointer events with keyboard-accessible buttons for undo, clear, and download. Label any future social upload as unavailable until the upload policy and endpoint are approved.

- [ ] **Step 4: Run tests and build**

Run: `node --test test/paint-route.test.js && npm run build`
Expected: PASS and successful build.

- [ ] **Step 5: Commit**

```bash
git add app components/paint lib/paint test/paint-route.test.js js/paint.js
git commit -m "feat: migrate coratcoret route"
```

### Task 7: Game migration with local score boundary

**Files:**
- Create: `app/game/page.tsx`, `components/game/star-catcher.tsx`, `lib/game/local-score.ts`, `test/game-route.test.js`
- Modify: `js/game.js` only if behavior extraction is necessary

**Interfaces:**
- `saveLocalScore(score: number): void` and `readLocalScores(): number[]` persist scores locally under a namespaced key.
- The page labels scores as local and does not present them as a global leaderboard.

- [ ] **Step 1: Write failing game tests**

Test route existence, playable start/restart controls, local score persistence, and absence of a fabricated global ranking claim.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test test/game-route.test.js`
Expected: FAIL because the Next game route and score boundary do not exist.

- [ ] **Step 3: Implement the game route**

Migrate the existing Tangkap Bintang behavior, keep scoring deterministic enough to test, and expose the local score history as local-only. Avoid claiming a public leaderboard until a real backend and ranking policy exist.

- [ ] **Step 4: Run tests and build**

Run: `node --test test/game-route.test.js && npm run build`
Expected: PASS and successful build.

- [ ] **Step 5: Commit**

```bash
git add app components/game lib/game test/game-route.test.js js/game.js
git commit -m "feat: migrate local game route"
```

### Task 8: Compatibility links, verification, and structure cleanup

**Files:**
- Modify: legacy HTML pages, `README.md`, `DESIGN.md`, `test/verify-links.js`
- Create: `test/next-routes.test.js`, `docs/superpowers/plans/2026-12-07-wib-retro-y2k-migration-progress.md`
- Delete only after verification: obsolete duplicated frontend files that are no longer linked or needed

**Interfaces:**
- Every public Next route has a working destination and compatibility links do not point to missing pages.
- The progress ledger records migration decisions and verification evidence.

- [ ] **Step 1: Write failing route compatibility tests**

Test all canonical routes, navigation hrefs, legacy compatibility links, no horizontal-overflow-prone fixed widths in the new shell, and required document landmarks.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test test/next-routes.test.js test/verify-links.js`
Expected: FAIL for any unmigrated or stale links.

- [ ] **Step 3: Update compatibility links and documentation**

Point legacy pages to canonical Next routes or retain them only as verified fixtures. Update README with local startup instructions for the Next UI and SQLite service. Document that Supabase/Vercel remain deferred and that uploads/public launch remain gated.

- [ ] **Step 4: Run the full verification suite**

Run: `npm test && npm run build`
Expected: all existing and new tests pass, and the Next production build succeeds.

- [ ] **Step 5: Run the app and perform click-through verification**

Run the local services, visit every canonical route at desktop and narrow mobile widths, and record: navigation, account mode changes, social empty/error/ready states, Paint draw/undo/clear/download, and Game start/restart/local score behavior. Check the browser console for errors.

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "refactor: organize WIB frontend routes"
```
