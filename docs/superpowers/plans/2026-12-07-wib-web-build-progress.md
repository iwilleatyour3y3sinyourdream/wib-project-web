# SDD ledger — plan: D:\Web\WIB\docs\superpowers\plans\2026-12-07-wib-web-build.md

Workspace: D:\Web\WIB (local-first build; latest local backend commit f527901; follow-up Tasks 5–8 changes pending commit).
Mode: inline execution; TDD for backend additions; antislop during UI work.

CHOSEN FINAL TARGET STACK: Supabase (database/auth/storage), Vercel Hobby (gratis). CURRENT DEVELOPMENT STACK: Node.js local HTTP API + SQLite + local `data/uploads/`. No hosted project, billing, or public deployment created.

Task 1: complete — provider decision and local proof documented; hosted behavior remains unverified.
Task 2: complete — static pages, design direction, intro behavior, and local checks.
Task 3: complete locally — local auth/session/profile prototype and login UI. Supabase Auth migration remains future work.
Task 4: complete locally — SQLite/API foundation, feed, validation, image storage locally, owner boundaries, likes/views, export entry point. Public upload remains blocked by launch gates.
Task 5: complete locally — `policy.html`, `report.html`, `js/report.js`; reports are local-only and visibly not a production moderation workflow. No fabricated events or community facts added.
Task 6: complete locally — accessible labels/statuses, keyboard-oriented Paint/Game controls, explicit empty/error/status messaging, existing static verification preserved.
Task 7: complete locally — `docs/operations/free-tier-and-recovery.md`; SQLite export API, local restore instructions, no-overage/launch gate messaging, and `data/` ignored from Git.
Task 8: complete local deferred-feature release — `paint.html` + `js/paint.js` (pointer/touch drawing, undo, clear, PNG download) and `game.html` + `js/game.js` (keyboard game, restart, gameplay-derived score). These routes are not added to public navigation and remain a separate local release.

Latest verification:
- `npm test` → 69 static checks + 40 adapter checks + 7 local API checks; 0 failures.
- HTTP smoke test → `/` HTTP 200 and `/api/posts` HTTP 200 with empty feed.

Rulings:
- Local development uses SQLite and Node's built-in HTTP server instead of localStorage-only simulation, because the owner requested a complete local database before Supabase migration.
- Task 8 was implemented because the owner explicitly requested continuation through Task 8, while keeping Paint/Game out of the first public release navigation.

Remaining external work:
- Migrate local repository/service behavior to Supabase schema, Auth, Storage, and policies.
- Re-run provider-specific export/restore and browser E2E against hosted/emulated services.
- Obtain approval for moderation owner/escalation, upload limits/formats, retention, privacy, terms, contact, hosted provisioning, and Vercel deployment.
