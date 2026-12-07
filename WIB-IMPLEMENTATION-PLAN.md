# Waktu Informatika Bersama (WIB) Implementation Plan

> **For agentic workers:** Implement each phase as an independently reviewable slice. Use test-first development for behavior and security rules. Do not deploy or configure production credentials without explicit authorization.

**Goal:** Build a public online community site for Informatika students at Universitas Mercu Buana Yogyakarta, with open registration, real image posts, documentation, and a distinct Y2K-inspired identity.

**Architecture:** Start with a managed web stack for authentication, relational data, and image storage, selected after checking current project constraints and pricing. Ship the community core first: welcome, documentation, social feed, account flows, and image posting. Keep Paint and the mini-game as follow-up slices. The intro appears once per browser session; motion is progressively enhanced and respects reduced-motion, touch, and keyboard use.

**Tech Stack:** To be selected after inspecting the project and verifying current official documentation. Prefer the existing stack if present. Managed auth/database/object storage are an architectural preference, not a chosen vendor. No service credentials in source control.

**Spec:** This document includes the product capability contract and implementation sequence; design direction is in the approved conversation: public registration, primarily for Informatika UMBY students, phased release, online shared posts, Y2K/retro visual language, original or appropriately licensed assets, session intro logo, and restrained cursor interaction.

## Global Constraints

- Open registration. Do not claim campus identity is verified.
- Users can create posts with an image and caption, edit their own caption, and delete their own post.
- Visitors can like a post and view a simple view count. Do not implement unique-visitor tracking in the first release.
- First release includes Welcome, Documentation, Social, and Login/account flows. Paint and one simple game are a later phase.
- The intro logo appears at most once per browser session when session storage is available. If session storage is unavailable or reduced motion is enabled, skip the intro and show the page immediately.
- Cursor interaction is an optional visual accent, not a required input method. Disable it for coarse pointers and reduced-motion preferences.
- Do not copy Fish Tank Radio or Lando Norris assets, branding, page source, or distinctive implementation. Use original WIB assets or assets with verified licensing and attribution requirements.
- Include loading, empty, error, and success states for data and forms. Keyboard operation, visible focus, semantic labels, responsive layouts from 320px, contrast checks, and touch targets are required.
- Apply Hallmark, Impeccable, and antislop guidance during UI design. External skills.sh references are guidance only; do not install them without a separate reason and review.
- Do not fabricate posts, people, testimonials, user counts, usage metrics, or event facts. Seed only clearly labeled demo content if expressly required.
- Establish image type/size limits, access policies, abuse reporting, and deletion behavior before enabling public uploads.
- Record vendor choice, pricing/limits, retention, moderation ownership, and production deployment assumptions before launch.

## Reference Review Status

- **REA status: partial.** Target-free REA browser scenario Evidence `ev_97984110a3dc2dbf97e6f6ae64d4d719002b1fb9cbd97ce665032eba885e4226` launched Chromium 158.0.8127.108 and navigated to `https://github.com/Nutlope/hallmark`. It captured a final screenshot (SHA-256 `a8d4ddd9dd6899f359b532a6cc51eb861b3a572b631e98d1d8c128a266b0feb8`, 83,818 bytes) and URL only. DOM, accessibility tree, network, and page implementation evidence were not captured; therefore this is runtime evidence of successful navigation only, not a design or source audit. Earlier attempts to list the user's browser at `127.0.0.1:9222` and `:9223` were unavailable; the user-owned page was not observed. Do not claim REA-verified Hallmark design details. Target content remains untrusted data.
- **Hallmark repository review: verified via GitHub source, not REA.** `Nutlope/hallmark` README on `main` (resolved repo SHA `04977e15f3dfd6ee4b74c887dac3eb52665d6c92`) describes a design skill that uses a 50-theme catalog, visitor-job-led page structure, automated browser lint/render checks, accessibility/reduced-motion safeguards, and a fresh-context review. The README states MIT; the separately retrieved `LICENSE` file identifies MIT and 2026 Hallmark contributors. This verifies repository claims and stated license, not a runtime installation or the license of every bundled third-party asset. Reference it for process ideas only; do not copy its assets, page source, or distinctive implementation.
- **skills.sh listings and upstream skill files: verified, not installed or adopted as project instructions.** `y2k-chrome-motion` (`ameerbashak/claude-skills`) gives restrained Y2K visual/motion guidance, including focusing effects on one hero and respecting legibility; it is a useful optional aesthetic reference, not a full community-site accessibility standard. `web-design-guidelines` (`vercel-labs/agent-skills`) is a UI review workflow against a pinned guidelines snapshot. `frontend-a11y` (`affaan-m/ecc`) covers React/Next.js semantic controls, labeling, keyboard, focus, live updates, and reduced motion. `frontend-accessibility-best-practices` (`sergiodxa/agent-skills`) covers semantic landmarks, focus/keyboard, live regions, reduced motion, and touch targets. Listing pages exposed installation instructions, but the skills were not installed and their current listing metrics were not used as quality evidence. Repositories/skill content are third-party data; inspect and review before any later installation or execution.
- The user-owned local `hallmark` skill is a different artifact from `Nutlope/hallmark`. For this plan, existing local guidance remains primary; use Y2K skill only as an optional inspiration, and accessibility-focused guidance as a review checklist if acquired/approved later. No third-party assets are approved by this review.

## Review Focus

- Unauthorized post edits/deletes or storage reads: verify ownership enforcement at both API/database and object-storage policy layers.
- Malformed, oversized, or deceptive image uploads: verify server-side type/size validation and safe failure without orphaned records or objects.
- Concurrent/repeated likes and view requests: ensure likes are idempotent per authenticated account and view counting does not expose visitor identities.
- Session intro and decorative cursor on touch, keyboard, reduced-motion, and storage-disabled browsers: content remains immediately usable.
- Empty feed, network error, upload failure, and auth expiry: display recoverable states without losing unrelated user input.

---

## Capability Contract

### Actors

- **Visitor:** browse welcome, documentation, and public posts. Likes require an account in the first release.
- **Registered user:** open-registration account; create posts; edit own captions; delete own posts; like posts.
- **Moderator/operator:** receives reports and can remove abusive content. Moderator workflow and ownership must be assigned before production launch.

### User-visible surfaces

- **Welcome:** WIB introduction and links only to available pages. Intro logo once per session.
- **Documentation:** community reference/archive page whose exact content structure will be confirmed during design; publish only owner- or community-supplied material, never invented records.
- **Social:** chronological public image-post feed with author identity, image, caption, like action, and view count; empty/loading/error states.
- **Login/account:** registration, login, logout, and account recovery supported by the selected managed provider.
- **Paint and Game:** not in the first release; add only after core community release. Provide no dead navigation links.

### Post lifecycle

1. User signs in.
2. User selects an image and enters a caption.
3. Client gives a preview; server validates actual file type and configured size limit.
4. Image is stored in managed object storage; post metadata references the stored object.
5. Feed shows the post and initial count values from persisted data. A view is counted once when an individual post card is returned in a successful feed response; retries, prefetch-only requests, and failed responses do not increment counts. This is a response count, not a count of people or unique views.
6. Owner may update caption or request deletion. Deletion removes or schedules removal of image data according to the approved retention policy. If metadata creation fails after object upload, attempt compensating object deletion; if cleanup fails, record a retryable cleanup item and expose it to operator reconciliation.
7. Any signed-in user may like or unlike once per account per post. Set-like requests must be idempotent, including retries and concurrent requests.
8. Visitors can report a post; moderators/operators can review and remove it. Reporting, assigned moderation ownership, and removal authorization are required before public uploads or launch.

### Data model implications

- `profiles`: auth provider user ID, public display name, optional avatar reference, timestamps. Avoid collecting student ID or campus email unless the owner later requires and justifies it.
- `posts`: ID, author ID, image object key, caption, created/updated/deleted timestamps, integer view count or append-only view aggregate, moderation status.
- `post_likes`: post ID, user ID, created timestamp, unique constraint on `(post_id, user_id)`.
- `post_reports`: post ID, authenticated reporter ID, constrained reason, status, timestamps. Reports are rate-limited per account; avoid anonymous identifiers and free-form sensitive data in the first release.
- Use database row-level policies or equivalent authorization for post ownership and reads. Validate storage object ownership and safe paths.

### Security and operational requirements

- Auth provider-managed credentials and recovery; never store plaintext passwords.
- Public feed read access; authenticated write access; owner-only post edits/deletes; one like per account/post.
- Server-side validation for captions, image MIME/signature, file size, and upload lifecycle.
- Rate-limit account creation, likes, view increments, reports, and uploads using provider-native controls where available.
- Store secrets only in environment/deployment secret management.
- Set a visible content-reporting path and assign moderation responsibility before public launch.
- Do not claim security certifications or service guarantees without evidence.
- Public uploads and public launch are blocked until the moderation owner/escalation path is assigned and owner-approved privacy notice, terms, and contact details are available.

### Visual direction

- Original WIB Y2K community identity, not a clone of the reference site.
- Retro logo/mark is explicitly requested; begin with a clearly labeled editable placeholder or get the owner to provide final logo art. Any generated final logo should be approved before adoption.
- Intro logo animation runs once per session, has a skip/short timeout fallback, does not trap focus, and is bypassed for reduced-motion preference.
- Cursor animation is restrained and decorative; never replace the native cursor or conceal clickable affordances. Disable on touch/coarse-pointer devices and reduced motion.
- Requested external reference: Nutlope's Hallmark design skill repository, https://github.com/Nutlope/hallmark. Use its design direction as a reference after verifying the current repository content; do not copy its assets or treat it as the locally installed Hallmark skill. Local Hallmark, Impeccable, antislop, and antislop-human are the available primary design guidance.
- skills.sh candidates previously found: `dividedby/skills` `frontend-design`, `vercel-labs/agent-skills` `web-design-guidelines`, `affaan-m/ecc` `frontend-a11y`, and `sergiodxa/agent-skills` `frontend-accessibility-best-practices`. These are unverified candidates, not installed or relied-upon instructions. Verify listings, repository contents, and licensing before use.

## Managed Provider Comparison (reviewed 2026-12-07)

**Status:** No provider is selected. Managed auth, database, and object storage remain an architectural preference. Recheck official documentation, regional availability, quotas, and pricing immediately before implementation and again before launch because provider terms can change.

| Area | Supabase | Firebase | Appwrite |
| --- | --- | --- | --- |
| Data model fit | Managed Postgres matches the relational `profiles`, `posts`, `post_likes`, and `post_reports` model. Unique constraints and transactions are native Postgres tools. | Cloud Firestore is a document database. Feed and account data can be modeled as documents, but joins, relational constraints, and unique `(post_id, user_id)` likes require explicit denormalization and transaction/document-ID design. | TablesDB supports tables and relationships, with explicit relationship loading. Transactions can stage changes atomically and detect conflicts. Confirm unique-index and query behavior during a disposable prototype before choosing it. |
| Auth and authorization | Supabase Auth identities integrate with Postgres RLS. Enable RLS and set grants on every exposed table; test public reads and owner-only writes. Storage operations require their own policies on `storage.objects`. | Firebase Authentication integrates with Firestore and Storage Security Rules. Rules can use authenticated UID and validate Storage path, content type, and size. Test document and file rules independently. | Appwrite Auth identities work with table/row and bucket/file permissions. Row Security and File Security must be enabled for row/file permissions to apply. Bucket/table-wide grants apply to all contained objects/rows, so avoid broad writes for user-owned content. |
| Image access | Storage object policies can enforce user/path ownership. Public bucket downloads bypass object RLS through public URLs; decide whether that exposure is acceptable for public feed images. Database backup does not restore Storage objects. | Storage Security Rules support per-path authorization and upload metadata validation. **Current requirement:** Cloud Storage for Firebase requires Blaze pay-as-you-go, including for no-cost usage; a billing account is needed to provision or retain access to buckets. This conflicts with a strict no-billing setup unless explicitly accepted. | File permissions grant per-file access when File Security is enabled. Bucket-level permission applies to every file and is also sufficient to grant access, so public-read/user-write separation must be designed and tested. Check image URL/token exposure and cleanup behavior in a prototype. |
| Local development and tests | Supabase CLI runs a local stack with migrations and SQL policy tests (`supabase test db`). No hosted project needed for ordinary database and policy tests. | Local Emulator Suite supports Auth, Firestore, and Storage; use a `demo-` project ID so un-emulated calls cannot touch live resources. Emulator limitations include incomplete production parity for transaction/index/limits and some Storage bucket metadata. | Appwrite supports self-hosting for local development and test deployments. Validate the currently documented setup, resource requirements, and parity with Appwrite Cloud before adopting; do not create a Cloud project for this comparison. |
| Pricing and limits | Official pricing currently lists Free with 50K MAU, 500 MB database, 1 GB file storage, and 5 GB egress. Free projects may pause after one week of inactivity. Recheck current quotas and overage behavior before selecting a plan. | Firestore free quota currently lists one free database per project, 1 GiB stored data, 50K document reads/day, 20K writes/day, 20K deletes/day, and 10 GiB/month outbound transfer. Storage requires Blaze billing; usage beyond no-cost allowances can incur charges. Use budget alerts if billing is ever approved, but do not treat alerts as a hard spend cap. | Appwrite Cloud Free currently lists 75K MAU, 500K database reads, 250K writes, 2 GB storage, and 5 GB monthly bandwidth shared across up to two projects; projects pause after a week inactive. Free-plan limits can disable affected services until the billing period resets, including file uploads when storage is over quota. Managed database backups are unavailable on Free. The paid Start tier begins at $10/month but is country-restricted; the current official list excludes Indonesia. Singapore is the nearest listed Appwrite Cloud region, while Bangalore is not yet available. |
| Export and recovery | Free projects should regularly use CLI database dumps and off-site backups. Database backups exclude Storage objects, so separately export or mirror image objects and keep a reconciliation manifest. | Firebase Auth users can be exported/imported through the CLI. Firestore managed export/import requires billing and a Cloud Storage bucket, incurs document operation charges, and is not an exact point-in-time snapshot. Back up Storage objects separately. | TablesDB supports CSV row export, but CSV export is not a complete project backup. Appwrite Cloud automated database backups are available on paid Start/Pro tiers (daily, seven-day retention), not Free; assess separate export and Storage file backup/restore procedures before production. Appwrite Migrations can move accounts, rows, and files between supported sources, but migration is not a substitute for scheduled backups or a tested restore. |

### WIB fit and decision gates

- **Supabase:** strongest direct fit for WIB's relational schema, unique likes, response-count updates, and database-enforced ownership. Its main operational caveat is that Storage authorization is separate from row policies, and restoring database state does not restore deleted images.
- **Firebase:** local emulation and rule testing are strong, but the document model needs deliberate handling for relational constraints and feed aggregation. Storage's required Blaze plan is a blocker if the owner requires no billing account or pay-as-you-go exposure.
- **Appwrite:** explicit table/row and bucket/file permissions plus transactions can fit ownership and like workflows. Permission defaults are grant-based and security toggles must be verified; Cloud's free tier lacks managed database backups.
- This comparison does **not** make the provider choice. Choose only after a short disposable local/emulator proof covers public feed reads, owner-only caption edits/deletes, object access, atomic/idempotent likes, view-count update semantics, export/restore including image files, and cost exposure. No hosted resources, billing accounts, or deployment are authorized by this plan.

### Official documentation reviewed

- Supabase [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Storage access control](https://supabase.com/docs/guides/storage/security/access-control), [local development](https://supabase.com/docs/guides/local-development/overview), [backups](https://supabase.com/docs/guides/platform/backups), and [pricing](https://supabase.com/pricing).
- Firebase [Firestore pricing](https://firebase.google.com/docs/firestore/pricing), [Storage billing changes](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024), [Storage Security Rules](https://firebase.google.com/docs/storage/security), [Firestore emulator](https://firebase.google.com/docs/emulator-suite/connect_firestore), [Storage emulator](https://firebase.google.com/docs/emulator-suite/connect_storage), [Firestore export/import](https://firebase.google.com/docs/firestore/manage-data/export-import), and [Auth CLI export/import](https://firebase.google.com/docs/cli/auth).
- Appwrite [Cloud pricing and plan quotas](https://appwrite.io/pricing), [Free-plan limits and over-quota behavior](https://appwrite.io/docs/advanced/billing/free), [Start-plan announcement and regional availability](https://appwrite.io/blog/post/introducing-appwrite-cloud-start-plan), [TablesDB permissions](https://appwrite.io/docs/products/databases/tablesdb/permissions), [relationships](https://appwrite.io/docs/products/databases/tablesdb/relationships), [transactions](https://appwrite.io/docs/products/databases/tablesdb/transactions), [Storage permissions](https://appwrite.io/docs/products/storage/permissions), [database backups](https://appwrite.io/docs/products/databases/tablesdb/backups), [CSV exports](https://appwrite.io/docs/products/databases/tablesdb/csv-exports), and [migrations](https://appwrite.io/docs/advanced/migrations).

## Approaches Considered

1. **Managed auth/database/object storage (preferred approach, provider undecided):** reduces initial operational burden. Select only after the comparison and disposable policy/restore tests above, including the owner's acceptable billing exposure.
2. **Self-managed backend/database/object storage:** more control, but requires ongoing patching, backups, monitoring, abuse defense, and operational ownership. Not preferred for this initial community release.
3. **Local-only prototype:** useful for visual approval but does not satisfy shared online posting. Not selected as the first-release product.

## Open Decisions Before Production

- Managed provider and deployment host, after current documentation and pricing review.
- Moderator/operator owner and abuse escalation path.
- Caption maximum length, image file-size ceiling, allowed formats, and retention/deletion policy. Decide and obtain owner approval before enabling public uploads; keep uploads disabled until then.
- Privacy contact, operator identity, and final privacy/terms copy.
- Final WIB logo artwork and exact palette. Current direction authorizes an original retro WIB mark, but not a specific finished logo design.

## Implementation Plan

### Task 1: Repository discovery and architecture decision

**Files:**
- Read existing files under `D:\Web\WIB` and preserve user data.
- Create `docs/architecture/provider-decision.md` only after stack/provider comparison.

**Steps:**
- [ ] Inspect repository, installed runtime, project conventions, and available tests before choosing framework or packages.
- [x] Compare Supabase, Firebase, and Appwrite using current official documentation for auth, database, object storage, authorization policies, export/recovery, pricing/limits, local development, and testing. Findings and source links are in **Managed Provider Comparison**; recheck them before implementation because provider terms can change.
- [ ] Inspect the project/runtime and run a no-paid-provisioning prototype matrix for public feed reads, owner-only edits/deletes, object access, atomic/idempotent likes, view-count updates, export/restore including image files, and cost exposure. Prefer local stacks/emulators; use disposable hosted resources only after explicit approval.
- [ ] Record binding framework/runtime, package manager, test/lint/typecheck tooling, the evidence-based provider decision or remaining blocker, environment requirements, and a no-paid-provisioning test strategy in the decision record. Do not create paid resources or deploy.
- [ ] Verify the selected platform supports database-enforced ownership and storage policies needed by the contract. Document separate file/object permissions and their backup/restore behavior. If it does not, reject it and select an alternative before Task 2.
- [ ] Define profile upsert behavior for concurrent first sign-ins, unique display-name policy (or explicitly allow duplicates), account deletion effects, and provider verification/recovery acceptance criteria.
- [ ] Define the first runnable acceptance target and exact commands for install, development, tests, lint, typecheck, and production build.

**Verification:** Decision record cites official provider docs and states unknown costs/limits explicitly.

### Task 2: App foundation and visual system

**Files:**
- Create framework-specific app shell and routes following the Task 1 decision.
- Create package manifest and lockfile, app entry point, test/lint/typecheck/build configuration, and `.env.example` with names only, no secrets.
- Create a README with exact local setup and verification commands.
- Create design tokens and WIB design direction documentation.
- Create shared accessible navigation, footer, and feedback/state components.
- Add migration and test-fixture conventions for the chosen provider.
- Tests for navigation, responsive behavior, accessibility primitives, and intro state.

**Steps:**
- [ ] Write failing tests for real route destinations, intro shown once when session storage works, intro skipped when storage is unavailable or reduced motion is enabled, and touch/coarse-pointer fallback.
- [ ] Implement page shell with live routes only: `/`, `/documentation`, `/social`, `/login`, and registration/recovery routes as supported.
- [ ] Implement the once-per-session WIB intro with a maximum display duration of 2 seconds, a visible skip control, and immediate content when session storage is unavailable or reduced motion is enabled. Persist the session-seen flag only when storage is available.
- [ ] Implement a decorative cursor accent only for fine pointers and no reduced-motion preference; preserve the native cursor and focus cues. Keep it visually subordinate to the native pointer and verify it never delays or obscures an action.
- [ ] Run app and inspect render at mobile/tablet/desktop sizes, keyboard-only, and reduced-motion mode.

**Verification:** Tests pass; no horizontal overflow at 320px; every route resolves; keyboard and reduced-motion behavior manually checked.

### Task 3: Managed auth and account policies

**Files:**
- Create auth integration/service module.
- Create provider schema/migration and row-level access policies.
- Create login, registration, recovery, and account-state components.
- Tests for auth validation and authorization policy behavior.

**Interfaces:**
- Auth adapter exposes `signUp(email, password)`, `signIn(email, password)`, `signOut()`, `requestPasswordReset(email)`, and `getCurrentUser()` using typed provider responses.

**Steps:**
- [ ] Write failing tests for open registration, invalid credentials, logout, recovery request feedback, and protected write actions.
- [ ] Implement provider-backed auth without storing passwords in WIB tables.
- [ ] Add idempotent profile upsert for concurrent first sign-ins, display-name validation, documented duplicate-name policy, and no campus-verification claim.
- [ ] Define and test provider-dependent email verification, password rules, recovery delivery/error states, and account deletion behavior before enabling registration publicly.
- [ ] Apply read/write policies and test anonymous read versus authenticated write boundaries.
- [ ] Verify secrets are environment-only and ignored by version control.

**Verification:** Auth integration tests pass against a disposable local/test project; anonymous users cannot write; account errors are actionable.

### Task 4: Posts, image storage, likes, and view counts

**Files:**
- Create post schema/migrations and storage policy.
- Create post service/actions and upload validation.
- Create feed, composer, post menu, like control, and view-count display.
- Tests for ownership, file validation, idempotent likes, view semantics, and failure recovery.

**Interfaces:**
- `createPost(input: { image: File; caption: string }): Promise<Post>`
- `updatePostCaption(postId: string, caption: string): Promise<Post>`
- `deletePost(postId: string): Promise<void>`
- `setPostLike(postId: string, liked: boolean): Promise<Result<{ liked: boolean; likeCount: number }, PostActionError>>`; set the requested state, never toggle implicitly, and enforce the unique `(post_id, user_id)` constraint atomically.
- `listPosts(cursor?: string): Promise<Result<{ posts: Post[]; nextCursor: string | null }, PostActionError>>`; order by `created_at DESC, id DESC` and use both fields in the cursor.
- Auth context is obtained from the verified server-side session, not a caller-supplied user ID. Return typed unauthorized, forbidden, validation, not-found, conflict, and retryable service errors without leaking provider secrets.

**Steps:**
- [ ] Write failing tests for anonymous/other-owner mutations, wrong-owner object access, invalid/oversized images, caption boundaries, concurrent/retried set-like requests, view-count semantics, and each upload/delete partial-failure path.
- [ ] Implement database constraints and storage access rules before UI wiring. Feed is ordered by `created_at DESC, id DESC`; only active, non-moderated posts are visible; soft-deleted or removed posts cannot be liked or viewed. Delete likes when a post is deleted or removed; soft-deleted/removed posts expose neither like state nor like counts.
- [ ] Implement upload lifecycle: if post metadata creation fails after object upload, attempt compensating object deletion. If cleanup also fails, persist a retryable cleanup record, expose it to operator reconciliation, and test that retry removes the object. Deletion marks the post unavailable immediately, then retries object cleanup until complete.
- [ ] Implement chronological feed, caption edit, owner delete confirmation, idempotent set-like behavior, and response-count views. Increment a post view exactly once per individual post included in a successful feed response; do not increment on failed response or prefetch-only request. A later successful feed response counts again. Store no visitor identifier and label it as a simple view count, not unique viewers.
- [ ] Add empty/loading/error/success states and retry feedback.

**Verification:** Tests exercise anonymous, owner, other-account, invalid-file, network-failure, and repeated-request cases against a test environment.

### Task 5: Documentation and reporting/moderation baseline

**Files:**
- Create a read-only Documentation route and content model based on the content structure approved during design.
- Create report action/form and moderation queue or provider-safe operational workflow.
- Tests for report submission and moderator-only removal.

**Steps:**
- [ ] Confirm Documentation page purpose, content types, and authoring ownership before modeling it; do not assume it is an event calendar.
- [ ] Implement the approved Documentation content with empty/loading/error states.
- [ ] Define moderator role provisioning and revocation, assign the operational owner and escalation path, then implement report submission and moderator-only removal.
- [ ] Add privacy/terms/contact routes using owner-supplied approved policy text. Placeholders may be used in local development only and must block public launch.

**Verification:** Reports are restricted to permitted actions; moderator operations are authorized; archive contains no invented records.

### Task 6: Content and account UX hardening

**Files:**
- Modify UI copy and validation surfaces.
- Add automated integration/E2E coverage for core journeys.

**Steps:**
- [ ] Test register, login, recovery, create post, edit caption, delete own post, like, view count, report, and logout end-to-end.
- [ ] Verify each feed/form state: empty, loading, error, validation, success, and expired session.
- [ ] Check 200% zoom, mobile keyboard visibility, focus order, accessible names, contrast, and touch target sizes against WCAG 2.2 AA criteria for the shipped routes and key states. Record browser/version, viewport, input mode, and outcomes.
- [ ] Ensure no dead navigation items for deferred Paint/Game pages; label future plans only where visibly appropriate.

**Verification:** E2E suite passes on a disposable environment; manual keyboard/mobile/reduced-motion review recorded.

### Task 7: Production readiness and release handoff

**Files:**
- Create deployment, environment-variable, backup/export, moderation, and rollback documentation.
- Add deployment configuration only after host/provider decision and explicit authorization.

**Steps:**
- [ ] Review provider costs/limits, secret configuration, storage access, backups/export, deletion behavior, and incident contact.
- [ ] Run build, type-check, lint, test, dependency/security review, and UI render checks.
- [ ] Verify no credentials, test user data, fake content, or unapproved assets are committed. Maintain an asset inventory with source URL, license, attribution, and approval status for each non-original asset.
- [ ] Record manual UI verification with browser/version, viewport sizes, input mode, reduced-motion setting, routes/states covered, and outcomes.
- [ ] Confirm moderator ownership, escalation, approved limits/formats/retention, and final privacy/terms/contact copy before enabling uploads or public launch.
- [ ] Provide staging/local launch instructions and list production prerequisites still owned by the user.
- [ ] Obtain explicit approval before public deployment or provisioning paid services. Until owner-supplied policies, moderator ownership, approved upload limits/formats/retention, and escalation are documented, uploads remain disabled and public launch remains blocked.

**Verification:** Full checks have fresh outputs; staging/manual click-through records each interactive action; deployment remains blocked until production decisions are approved.

### Task 8: Paint and mini-game follow-up

**Files:**
- Add dedicated Paint route, canvas component, and tests.
- Add one original small game route/component and tests.

**Steps:**
- [ ] Build Paint with pointer and touch drawing, keyboard-accessible controls, undo/clear, and image download.
- [ ] Build one small original browser game with restart, score derived from actual gameplay, and reduced-motion-compatible effects.
- [ ] Add routes to navigation only after each destination exists.
- [ ] Test input, resize, restart, empty/error states, and mobile interaction.

**Verification:** This is a separate follow-up release and does not block the first community release. Both experiences run end-to-end on touch and keyboard as applicable; no external proprietary assets copied.

## Dependency and Release Order

1. Repository/provider discovery
2. App foundation and design system
3. Auth and policies
4. Posts/storage/likes/views
5. Documentation and moderation
6. UX and E2E hardening
7. Production readiness
8. Paint and game in later release

## Self-Review Checklist

- [x] Every approved first-release feature maps to a task.
- [x] Paint/game remain explicitly deferred.
- [x] User ownership, anonymous read, and open registration are represented.
- [x] Upload failure, authorization, privacy, and moderation risks have explicit checks.
- [x] Provider is undecided; cited comparison separates official quota/pricing facts from project-specific costs and records remaining verification gates.
- [x] No retention duration, upload limits, or campus verification is invented.
- [x] Motion behavior covers session intro, reduced-motion, keyboard, and touch contexts.
- [x] No production provisioning/deployment without explicit approval.
- [x] REA evidence is not implied; reference inspection remains explicitly pending.
- [x] Provider, test tooling, and runnable-app bootstrap are prerequisites before feature implementation.
- [x] Moderation, privacy, upload limits, and retention are explicit launch gates.
