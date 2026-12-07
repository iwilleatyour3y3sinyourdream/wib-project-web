# WIB Community Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and locally verify the first WIB community website, with a documented path to free hosting and backend services, while keeping production provisioning and deployment behind explicit approval.

**Architecture:** Start from the existing product contract and perform a no-cost eligibility gate before creating application code. Build a responsive, accessible web app in the selected existing or justified framework, with provider-specific auth, relational post data, and image storage isolated behind tested adapters. Keep uploads disabled until moderation, retention, privacy, terms, contact, and provider cost limits are approved.

**Tech Stack:** Undecided until Task 1. Prefer the installed/project-native runtime and package manager. Supabase Free is the leading candidate to test; Appwrite Cloud Free is an alternative; Firebase Storage is not eligible under the current no-billing constraint. Candidate frontend and free host must be verified against current official terms before adoption.

**Spec:** `docs/superpowers/specs/2026-12-07-zero-cost-wib-design.md`; product behavior and implementation contract: `WIB-IMPLEMENTATION-PLAN.md`.

## Global Constraints

- Initial hosting, backend, database, authentication, and image storage must have a usable Rp0 path with no required payment method or billing account.
- Do not create hosted projects, add billing, buy a domain, enable paid services, or deploy publicly without explicit owner approval.
- If a free-tier limit is insufficient, disable or defer the affected feature; never silently upgrade or incur overage.
- Start with a free provider subdomain; custom domain is optional later and requires separate approval.
- Public open registration must not claim campus identity verification.
- Posts contain an image and caption; owners can edit their own caption and delete their own post.
- Likes require an account and are idempotent per account/post. Views count successful feed-response inclusions, not unique visitors.
- First release includes Welcome, Documentation, Social, and account flows. Paint and a mini-game are deferred.
- Do not fabricate posts, people, testimonials, user counts, usage metrics, or event facts.
- Keep public uploads and public launch blocked until upload limits/formats, retention/deletion, moderation owner/escalation, privacy notice, terms, and contact are approved.
- No copying of Fish Tank Radio or Lando Norris assets, branding, source, or distinctive implementation.
- Apply antislop DURING UI work. UI must be responsive from 320px, keyboard-operable, accessible, and respect reduced motion.

## Review Focus

- Free-tier quota exhaustion, account signup requirements, idle pauses, and automatic overage behavior: test that the app fails safely, never sends users to an unapproved upgrade, and preserves exportability in Tasks 1, 4, and 7.
- Cross-account post or object access: test anonymous reads, owner writes, and other-user denial in Tasks 3 and 4.
- Malformed, oversized, or deceptive image uploads and partial upload/delete failures: test validation, compensation, and cleanup retry in Task 4.
- Concurrent/retried likes and feed fetches: test idempotent state-setting and the exact view-count semantics in Task 4.
- Mobile, keyboard, reduced-motion, session-storage failure, and auth-expiry states: test the relevant journeys and recoverable UI in Tasks 2, 3, and 6.

---

## File Structure

- `docs/architecture/provider-decision.md`: verified framework/runtime, provider, host candidates, no-card evidence, quotas, local-vs-hosted test coverage, recovery procedure, and unresolved limitations.
- `package.json` and lockfile (or the selected project's native manifest): exact dependency and verification commands after Task 1.
- `.env.example`: variable names only; never secrets.
- `README.md`: local setup and test/build commands.
- `src/` (or selected framework's standard source layout): page routes, shared shell, UI state, and feature modules.
- `supabase/` or equivalent provider-native directory: schema migrations, policies, and local test configuration only if Supabase is selected.
- `tests/`: unit, policy/integration, and browser journey tests matching the selected tooling.
- `docs/operations/`: local export/restore, moderation, quota response, and launch checklist.

## Tasks

### Task 1: Verify free stack eligibility and local proof

**Files:**
- Create: `docs/architecture/provider-decision.md`
- Read: `WIB-IMPLEMENTATION-PLAN.md`, `docs/superpowers/specs/2026-12-07-zero-cost-wib-design.md`

**Interfaces:**
- Produces the binding frontend/runtime/package-manager choice, provider/host choice or explicit blocker, exact local commands, env variable names, and a table separating local evidence from hosted-only evidence.

- [ ] Verify runtime/tool availability and workspace conventions. Preserve existing files; note that the workspace is not currently a Git repository and do not initialize one without approval.
- [ ] Check current official documentation for candidate database/auth/storage and static-host free tiers, required payment method/billing, regional availability, quotas, idle pause, over-quota behavior, data export/restore, free subdomain, and custom-domain support.
- [ ] Evaluate local prototype proof for public feed query, owner-only edit/delete, object access, atomic idempotent likes, response view counting, and database plus image export/restore. Do not provision hosted services.
- [ ] Record all assumptions and costs as verified facts or explicit unknowns. Reject any path that requires a card/billing account or can automatically incur charges under the stated constraints.
- [ ] If no complete eligible backend path can be verified, stop dependent implementation at this gate and present the unresolved choice. Continue only with explicitly independent local UI planning, not simulated claims of shared-post functionality.
- [ ] Run the selected local prototype checks and record exact commands/results, distinguishing emulator evidence from production evidence.

**Verification:** Decision record has primary-source links and a pass/block status for every required service. No hosted account, paid resource, or public deployment has been created.

### Task 2: App foundation and UI direction

**Files:**
- Create: project manifest/lockfile, app shell, route skeletons, test/lint/typecheck/build configuration, `.env.example`, `README.md`, design tokens, and tests, following Task 1's stack decision.
- Create: shared navigation, footer, accessible form/status primitives, and a distinct WIB design direction document.

**Interfaces:**
- Produces real routes `/`, `/documentation`, `/social`, `/login`, and provider-supported registration/recovery routes.
- Shared UI primitives expose accessible labels and recoverable loading, empty, error, and success states.

- [ ] Write failing tests for real route destinations, session intro behavior, storage-unavailable fallback, reduced-motion bypass, and touch/coarse-pointer fallback.
- [ ] Run those tests and confirm they fail for the intended missing behavior.
- [ ] Implement the minimal application shell and route skeletons; do not add dead links for Paint/Game.
- [ ] Implement the WIB intro shown at most once per browser session, with a visible skip and a maximum display duration of 2 seconds; bypass when session storage is unavailable or reduced motion is enabled.
- [ ] Add decorative cursor interaction only if it preserves native cursor use and is disabled for touch/coarse pointer and reduced motion. Document the purpose of major visual decisions and set explicit ENERGY/RHYTHM/MOTION dials.
- [ ] Run app and inspect at 320px, tablet, and desktop widths; check keyboard-only and reduced-motion behavior.

**Verification:** Route and behavior tests pass, build succeeds, no horizontal overflow at 320px, all controls have real behavior, and the UI direction and antislop checks are recorded.

### Task 3: Authentication and account policies

**Files:**
- Create: provider schema/migration and row policies, auth adapter, login/registration/recovery/account-state UI, and tests.

**Interfaces:**
- `signUp(email, password)`, `signIn(email, password)`, `signOut()`, `requestPasswordReset(email)`, `getCurrentUser()` return typed provider results.

- [ ] Write failing tests for open registration, invalid credentials, logout, recovery feedback, protected writes, and profile creation under concurrent first sign-in.
- [ ] Run tests and confirm expected failures before implementation.
- [ ] Implement provider-backed auth without storing passwords in WIB tables and without claiming campus verification.
- [ ] Implement idempotent profile upsert, display-name validation, and the documented duplicate-name choice.
- [ ] Define and test verification, password, recovery, and account deletion behavior based on the selected provider before enabling public registration.
- [ ] Apply anonymous read/authenticated write policies and verify environment secrets are not tracked.

**Verification:** Local integration tests pass; anonymous writes and unauthorized profile/post mutations are denied; failures display clear recovery guidance.

### Task 4: Feed, posts, image upload, likes, and views

**Files:**
- Create: post schema/migrations, object policies, post services/actions, feed/composer/post controls, validation and lifecycle tests.

**Interfaces:**
- `createPost(input: { image: File; caption: string }): Promise<Post>`
- `updatePostCaption(postId: string, caption: string): Promise<Post>`
- `deletePost(postId: string): Promise<void>`
- `setPostLike(postId: string, liked: boolean): Promise<Result<{ liked: boolean; likeCount: number }, PostActionError>>`
- `listPosts(cursor?: string): Promise<Result<{ posts: Post[]; nextCursor: string | null }, PostActionError>>`
- Resolve identity from the verified session, never from caller-supplied user IDs. Use `created_at DESC, id DESC` cursor ordering.

- [ ] Write failing tests for anonymous/other-owner changes, wrong-owner object access, invalid and oversized images, caption boundaries, repeated/concurrent set-like calls, response view counts, and upload/delete partial failures.
- [ ] Run tests and confirm failures are caused by missing expected behavior.
- [ ] Implement schema constraints and database/storage access policy first; visibility excludes removed/moderated posts, and deletion/removal clears likes.
- [ ] Implement upload compensation and retryable cleanup records for failures after object upload; make a post unavailable immediately on delete while object cleanup retries.
- [ ] Implement chronological feed, owner caption edit/delete, idempotent like state-setting, and view increments once for each post in a successful feed response; do not count failed or prefetch-only responses or store visitor identity.
- [ ] Show empty/loading/error/success states and preserve unrelated form input on recoverable failure.
- [ ] Keep public upload feature disabled until Task 7 approval gates are satisfied.

**Verification:** Local provider tests cover anonymous, owner, other-account, malformed file, network failure, retries, and quota failure. No public uploads are enabled.

### Task 5: Documentation and reporting/moderation baseline

**Files:**
- Create: Documentation route/content structure, report form/action, moderator workflow, tests, and policy page shells.

**Interfaces:**
- Documentation content is owner/community-supplied and read-only for public visitors unless a separate authoring role is approved.
- Reports are account-associated, reason-constrained, and rate-limited; moderator actions require explicit authorization.

- [ ] Confirm documentation purpose/content types/ownership without assuming an event calendar.
- [ ] Write tests for report submission, rate limit, and moderator-only removal.
- [ ] Implement report workflow and a safe moderation queue or provider-safe operational procedure.
- [ ] Add privacy, terms, and contact routes; local placeholders must be visibly labeled and cannot pass launch readiness.

**Verification:** No invented archive content; report and moderator access boundaries pass local tests; missing owner-supplied policies remain an explicit launch blocker.

### Task 6: Core journey and accessibility hardening

**Files:**
- Modify: core UI copy, validation, and recovery states.
- Create: integration/E2E scenarios and manual verification record.

- [ ] Test register, login, recovery, create post, edit caption, delete own post, like, feed response count, report, and logout end-to-end.
- [ ] Verify loading, empty, error, validation, success, expired-session, and quota-exceeded states.
- [ ] Check 200% zoom, mobile keyboard visibility, focus order, accessible names, contrast, reduced motion, and touch targets against WCAG 2.2 AA for shipped routes.
- [ ] Confirm all navigation targets exist and deferred Paint/Game are absent or explicitly labeled as coming later without dead controls.
- [ ] Record browser/version, viewport, input mode, and outcome for each manual interaction.

**Verification:** E2E suite passes on local/emulated services; manual accessibility and interaction checks are documented with actual outcomes.

### Task 7: Free-tier operations and release readiness

**Files:**
- Create: `docs/operations/free-tier-and-recovery.md`, `docs/operations/moderation.md`, deployment/environment guide, backup/export procedure, and launch checklist.
- Add deployment config only after host selection and explicit owner approval.

- [ ] Document quota exhaustion behavior, pause/recovery behavior, no-overage guarantee evidence or provider limitations, and safe user messaging.
- [ ] Implement and test separate database and image export, local restore, and a manifest/reconciliation check.
- [ ] Run build, typecheck, lint, test suite, dependency/security review, and UI render checks with fresh output.
- [ ] Verify no credentials, test-user content, fabricated copy, or unapproved assets are present; record provenance/license for non-original assets.
- [ ] Confirm moderator and escalation ownership, approved upload limits/formats/retention, privacy/terms/contact, and domain/host decisions with the owner.
- [ ] Keep uploads disabled and public deployment blocked until every approval is recorded. Do not create hosted resources or deploy as part of this plan without separate explicit approval.

**Verification:** Recovery exercise succeeds locally; release checklist names all unresolved prerequisites; public deployment remains unperformed absent authorization.

### Task 8: Deferred Paint and mini-game release

**Files:**
- Create: dedicated Paint route/component and one original small game route/component with tests.

- [ ] Obtain renewed scope approval before starting this later release.
- [ ] Build Paint with pointer/touch drawing, keyboard-accessible controls, undo/clear, and image download.
- [ ] Build one original small browser game with restart and score derived from actual gameplay.
- [ ] Add navigation only for implemented routes and test touch/keyboard/reduced-motion behavior.

**Verification:** Separate release; it does not block the first community release and uses no copied proprietary assets.

## Dependency and Release Order

1. Free stack eligibility and local proof
2. App foundation and UI direction
3. Authentication and policies
4. Feed/posts/storage/likes/views
5. Documentation and reporting/moderation
6. Core journey and accessibility hardening
7. Free-tier operations and release readiness
8. Paint/game in a later approved release

## Scope and Safety Notes

- Workspace currently has no Git metadata. Do not initialize Git, overwrite user files, or delete files as part of implementation without first discussing it.
- The previously mentioned `tes` file is absent in the current workspace listing; do not recreate or infer its contents without the owner's confirmation.
- Local emulator or mock success must never be reported as proof of hosted-provider behavior.
- A free-tier label alone is insufficient: document payment method, billing, overage, and quota conditions from current official sources before selection.
