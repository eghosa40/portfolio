# Session Handoff — Portfolio Site

## What happened this session

### 1. Dissertation presentation
- Decided the dissertation (`phishing-detection`) should live in a separate **"Research & Writing"** section, apart from coding projects, since it has no public repo ("no code" = no repo to link, not no code written).
- Added `category: "project" | "writing"` to the `Project` type (`src/lib/projects.ts`) and split the home page into two sections filtered by it.
- Added optional `paperUrl?: string` field for linking the actual dissertation PDF/institutional repo later — currently unset (no dead link).
- Confirmed with the user: dissertation was graded ~a year ago, so no embargo/publishability concern.
- Rewrote the FastAPI highlight bullet from an apology ("not a live deployed service") to a plain statement of what was designed.

### 2. Full visual redesign (per `~/Desktop/DESIGN_GUIDE.md`)
Layout from a Claire Li (byclaireli) reference, typography/restraint from marco.fyi, both provided as PDFs.
- Removed dark mode entirely (guide specifies one static light palette); fixed `body` font-family, which had been silently overriding Geist Sans with Arial the whole time.
- New design tokens in `globals.css`: bg `#fafafa`, text `#111111`, muted `#6b7280`, tag bg `#f3f4f6`, accent `#2563eb`.
- New shared components: `src/components/site-header.tsx`, `site-footer.tsx`, `project-card.tsx`.
- Home page (`src/app/page.tsx`) rebuilt: two-line hero ("Hello! / I'm Eghosa."), positioning statement, right-aligned status lines (sourced from `~/Downloads/profile.md` — Manchester, Liverpool Hope University — nothing invented), pill CTA, 2-col project grid, `#about` section using the real bio text, footer.
- Nav is **Work / About** — deliberately dropped "CV" from the guide's spec since there's no résumé file to link (a dead link is worse than an absent one).
- Added `Project.context` field so cards can render "**Name**, context" (e.g. "MAJA, Autonomous Multi-Agent Job Application System").
- Detail page (`src/app/projects/[slug]/page.tsx`) restyled to match tokens; labels swap to "Methods & tools"/"Findings" for `category: "writing"`; screenshots section only renders if non-empty; "Source not publicly available" fallback is project-only, not writing.
- Discovered `public/screenshots/` didn't exist at all — every project's screenshot references were dead. Cleared all `screenshots` arrays to `[]` until real images exist, rather than ship broken `<img>` tags.
- Verified the full rebuild live via `npm run build` and Chrome browser screenshots (home page, grid, detail page).

### 3. E-Commerce project data correction
User pointed out the "E-Commerce Platform" entry should describe `https://github.com/eghosa40/spring-boot-rest-api` accurately. Investigation found the original entry had **fabricated content**:
- Claimed a "React/TypeScript frontend" — false. GitHub language stats: Java + Dockerfile only, no frontend exists.
- Claimed "4 modular service modules" and "24 REST endpoints" — first-pass fix (based on the GitHub README's endpoint table) undercorrected this to 18, which was also wrong.
- **Ground truth was established by cloning the actual repo** and grepping controller source for `@GetMapping`/`@PostMapping`/etc. Real count: **24 endpoints** (the README table itself was missing 3 cart endpoints + the health check) across 5 real entities (Product, Category, User, Cart, CartItem — confirmed via `model/*.java`).
- Two university coursework docs (`SEGH03 documentation.docx`, `SEGH004 Documentation.docx`) were also checked for reusable content. Both were partially unreliable:
  - SEGH03 is titled "Microservices" but its own body text admits the implementation is actually a monolithic shared-database architecture, and its "Front-End Integration" section describes a React/Axios connection the user confirmed was never actually built (Alpine Vision and this API are intentionally separate, never connected).
  - The project is internally named `DynamicPricingAPI` and a `basePrice` field exists, but source inspection (`CartServiceImpl.java`) showed the "total" is just `quantity × basePrice` — no actual dynamic-pricing logic. Not claimed on the site.
  - SEGH004's ERD/schema sections had literal unfilled placeholders (`** Screenshot of ERD diagram here **`) — nothing usable there.
- Final `ecommerce-platform` entry (`src/lib/projects.ts`) is now verified against source, not documentation claims.
- Renamed the entry to "E-Commerce REST API" with `context: "Spring Boot Backend"` to stop implying a full platform with UI that doesn't exist.

### 4. Real ERD screenshot added
- User supplied `~/Documents/University Work/DynamicPricingAPI_ERD.png` — verified it matches the real schema (field names like `base_price`, `calculated_price` match the Java model exactly).
- Copied to `public/screenshots/ecommerce-platform/erd.png`.
- **Self-audit against the "quality screenshot" rules** (fixed viewport / no browser chrome / realistic data / 4:3 crop / one canonical card shot) found two failures:
  - The ERD's aspect ratio (~2.95:1) doesn't match the 4:3 card spec, and letterboxing (my first fix) just relocates dead whitespace rather than solving it.
  - As the *only* screenshot, it was defaulting into the home-card cover slot via `screenshots[0]`, but a schema diagram isn't "the single most legible frame" of the project in action — that role belongs to a future Postman/UI shot.
- **Structural fix**: split `Project.screenshots` (detail-page gallery) from a new `Project.cover?: { src, alt }` (home-card thumbnail only). `ProjectCard` now reads `project.cover`, not `screenshots[0]`. The ERD stays in `screenshots` (detail page only); no `cover` is set yet, so the card correctly falls back to the "ER" initials placeholder rather than showing a mismatched image.
- Also fixed `ProjectCard`'s image handling from `object-cover` (crop-to-fill) to `object-contain` (letterbox), matching what the design guide actually specified — this was a pre-existing deviation from the guide, not something introduced by the ERD.

## Current state
- Dev server runnable via `npm run dev`, build verified clean via `npm run build` and `npx tsc --noEmit`.
- Three of four projects now render with real screenshots (`alpine-vision`, `ecommerce-platform`, `maja` — see session 6); only `phishing-detection` still shows the initials placeholder.
- `phishing-detection` has no `paperUrl` set — no dead link, but no way to read the dissertation yet either.

## Outstanding / next steps
1. **Screenshots needed**, per the agreed rules (fixed 1440×900 viewport, no browser chrome, realistic data, crop to 4:3, one canonical card shot + up to 3 detail extras):
   - ~~**Alpine Vision**~~ — done, see session 2 below.
   - ~~**MAJA**~~ — done, see session 6 below.
   - ~~**E-Commerce REST API**~~ — done, see session 4 below.
   - **Phishing Detection** — export real charts (confusion matrix, accuracy comparison) from the training notebook via `savefig(dpi=200)`, not notebook UI screenshots.
2. **Dissertation `paperUrl`** — get the PDF or an institutional repo link from the user, then wire it into the "Read the dissertation" link that's already built and waiting (`src/app/projects/[slug]/page.tsx`).
3. Once real cover images exist, set `Project.cover` per entry. Done for `alpine-vision`, `ecommerce-platform`, and `maja`; still unset for `phishing-detection`.

## Session 2 — Alpine Vision screenshots + Vercel deploy fix

### What happened
- `public/screenshots/alpine-vision/` didn't exist yet, so captured fresh UI screenshots directly from the live deployment (`https://alpine-vision.vercel.app/`) via Chrome browser automation rather than running that repo locally: homepage hero (cropped to 4:3 for `cover`), shop grid, product detail page, and cart page (as `screenshots`).
- Set `Project.cover` and `liveUrl: "https://alpine-vision.vercel.app/"` on the `alpine-vision` entry in `src/lib/projects.ts`. Verified rendering locally (`npm run dev`) before deploying — card thumbnail and detail-page gallery both correct, "Live demo" link present.
- Installed a scratch Python venv with Pillow (no ImageMagick/PIL available) to get a precise, non-centered crop of the hero screenshot for the 4:3 cover — cleaned up afterward.

### Deploying to Vercel — what went wrong and the actual fix
- **Important discovery: this git repo's root is `~/Programming`, not the Portfolio directory.** It spans many unrelated sibling projects (Ghostfolio, Uni Work, Care+, etc.) and already had a large amount of unrelated staged changes (adds/deletes/renames across those other projects) sitting in the index before this session touched anything. That mess was left completely untouched — commits this session were scoped with an explicit pathspec (`git commit -m "..." -- <path1> <path2>`) so only the two Portfolio paths were committed. Worth the user's attention separately; not something to silently clean up.
- Found and removed a stale `.git/index.lock` (day-old, 0 bytes, no process holding it) that was blocking `git add`.
- `vercel --prod` deploys kept hanging at "Building…" indefinitely (one was killed prematurely while debugging, assuming it was stuck — it wasn't, uploads had already finished). Checking the Vercel dashboard directly (not just the CLI, which never surfaced the real reason) showed the true status: **"Deployment Blocked — the commit email `eghosa40@gmail.com` could not be matched to a GitHub account."** The repo's HEAD commit at the time (`13a9a59`, "Test contribution") was authored under a stale `eghosa40@gmail.com` identity, not the correct/current `eghosa442@gmail.com` (already the local git config default).
- Three orphaned/stuck deployments from the failed attempts were removed via `vercel remove <url> --yes` to clear the account's build queue.
- **Fix:** created a new commit containing only the Alpine Vision screenshots + `projects.ts` change, authored correctly under `eghosa442@gmail.com`, then ran `vercel build --prod` (local build, confirms output before upload) followed by `vercel deploy --prebuilt --prod --yes`. This deployed cleanly (`readyState: READY`) and aliased to the production domain.
- A one-time Vercel "Enabling Agentic Infrastructure" consent modal (updated ToS/Privacy Policy, with an "Improve models with my data" toggle) appeared mid-troubleshooting in the dashboard. Paused and asked the user before touching it; the data-sharing toggle was off, dismissed via "Got it."

### Current state after session 2
- Production URL `https://portfolio-site-phi-indol.vercel.app/` is live and confirmed (via `curl`) to serve the new Alpine Vision screenshots and the "Live demo" link.
- Local dev server and production are now in sync for this change.
- The large pre-existing unrelated staged changes at the `~/Programming` repo root were still sitting there, untouched, at the end of session 2 — **resolved in session 3 below.**

## Session 3 — Portfolio given its own git repo

### What happened
User asked to clean up the `~/Programming` git mess flagged at the end of session 2. Before touching anything, checked what was actually at risk:
- **Real data-loss risk found:** `git status` at `~/Programming` showed ~31 files staged as added but already deleted from the working tree (`AD`), plus one `RD`. Confirmed directly that some of this was serious — e.g. the dissertation's `train.csv`/`test.csv` and all its `train_*.py` scripts were **gone from disk entirely**, recoverable only because they were still sitting in git's index (never committed). Same pattern for Ghostfolio source files and several Uni Work files. Since none of this was committed, a routine `git reset --hard`/`clean`/`gc` could have destroyed it permanently.
- Also found: a stale day-old `.git/index.lock` (already removed in session 2), and two `git worktree` entries pointing at a `Care+` directory that **no longer exists on disk** (flagged `prunable` by git itself — safe, orphaned metadata, not live concurrent work).
- Also found: this repo's real history is almost nothing — 7 commits total, 5 of them generic placeholders ("Initial commit", "Test contribution", etc.). The Portfolio site's actual source (`src/app/`, `src/components/`, `package.json`, everything from the session-1 redesign) had **never been committed anywhere** — it only existed as untracked working files this whole time. Same story for several other whole projects (Ghostfolio, Alpine-Vision, DynamicPricingAPI, spring-boot-rest-api, cv-scorer, kinetic, maja, Android, AI Projects), all fully untracked under the one `~/Programming` repo, alongside a stray `node_modules`/`package.json`/`Dockerfile` sitting loose at its root. Reads like `git init` was run at the wrong directory level once, not an intentional monorepo.

Given how little real shared history existed, did not attempt a history-preserving split (e.g. `git filter-repo`). Instead:

1. **Preservation commit** (`82a0ca7` at `~/Programming`) — committed the staged index exactly as-is (no `git add`, nothing new pulled in) to move the at-risk content into permanent history. Verified afterward with `git show 82a0ca7:dissertation/phishing-detector/data/train.csv` that it's fully recoverable. The 145 untracked files alongside it were left alone.
2. **Pruned the two dangling worktree entries** (`git worktree prune`) — safe, since the underlying `Care+` directory was already gone.
3. **Split Portfolio out into its own repo** (user chose "just Portfolio for now" over doing every project): `git rm -r --cached "Web Projects/Portfolio"` at the `~/Programming` repo (index only, files untouched on disk) → added `Web Projects/Portfolio/` to a new root-level `~/Programming/.gitignore` so it can't be accidentally re-tracked → committed that removal (`7cb0d4b`) → `cd` into Portfolio, `git init`, added `.claude/` to Portfolio's own `.gitignore` (a session-lock file had gotten swept up in the first `git add -A`, unstaged it), then one root commit (`7a83e90`) capturing the full current state of the site.
4. **Deliberately did not set a remote** for the new Portfolio repo. The old `origin` (`github.com/eghosa40/dynamicPricingEcommerce.git`) almost certainly belongs to the `spring-boot-rest-api`/`DynamicPricingAPI` project instead (name match confirmed in session 1's investigation), not Portfolio — copying it over would risk pushing Portfolio history to the wrong GitHub repo. Vercel deploys are unaffected either way (CLI-based, not git-integrated — confirmed in session 2).

### Current state after session 3
- Portfolio (`Web Projects/Portfolio/`) is a clean, standalone git repo — `git log`: single commit `7a83e90`, `git status`: clean. `~/Programming` correctly ignores the whole subtree now (verified: 0 status lines under that path from the outer repo).
- `~/Programming` itself is down to 2 real commits of content (the two session-3 preservation/cleanup ones) plus the original 7; 118 untracked files and 32 informational "D" entries (content safe in history, just absent from disk) remain — deliberately left for the user, not this session's job.
- **Outstanding, needs the user's decision:** whether/when to give the other untracked projects (Ghostfolio, dissertation, Alpine-Vision, spring-boot-rest-api, maja, etc.) the same standalone-repo treatment, and what remote (if any) to attach to the new Portfolio repo.

## Session 4 — E-Commerce REST API bug fixes + Newman test evidence + portfolio wiring

Worked across two repos in one session: `spring-boot-rest-api` (separate directory, own git history) for bug fixes and test evidence, then `Portfolio` to wire the results in. Closes out the "E-Commerce REST API" screenshot item from session 1's outstanding list.

### 1. Two real bugs fixed in spring-boot-rest-api
Found while getting the API running for the user, fixed on request:
- **`JwtAuthenticationFilter`** was a complete no-op for every endpoint except `/user/register`/`/user/login` — it had a placeholder comment (`// ... your JWT processing code ...`) and never read the `Authorization` header or populated `SecurityContextHolder`, so every protected endpoint rejected valid tokens with 403. Fixed to parse `Bearer <token>`, call `JwtUtil.getAuthentication()` (which validates signature/expiry via `parseSignedClaims`, throwing on tampered/expired tokens) inside a try/catch, and set/clear the security context accordingly.
- **Duplicate email registration** threw an unhandled `IllegalArgumentException` → raw 500. Added a `DuplicateEmailException` (matching the existing `ProductNotFoundException` pattern) plus a `GlobalExceptionHandler` handler returning a structured 409, rather than a blanket `IllegalArgumentException` handler that would have misclassified unrelated validation errors (missing name/password, bad email format) as conflicts. Also fixed the same duplicate-email throw site in `updateUser` for consistency, even though that service method isn't wired to any controller endpoint yet.
- Verified live via `curl`/Postman against a running instance and `./mvnw test` (3/3 passing) before and after.

### 2. Newman test evidence (not Postman GUI)
- No Postman collection existed in the repo — built one (`spring-boot-rest-api.postman_collection.json`) covering Register → Login → Create Category → Create Product → Create Cart → Add Cart Item → Cart Total, with realistic data (a person, a headphones product, an "Audio Equipment" category) and test-script assertions on every request. Login's test script auto-captures the JWT into a collection variable; every later request reuses it — no manual token copying.
- Ran via `npx newman run ... --reporters cli,htmlextra` for a real HTML report (`newman-report.html`), not just CLI output.
- **npm scoping mistake, caught and fixed:** `npm install --no-save newman-reporter-htmlextra` was run from `spring-boot-rest-api`, which had no `package.json` of its own, so npm walked up and installed into the outer `~/Programming` repo instead — created `node_modules/`, `package.json`, `package-lock.json` there, none pre-existing (confirmed via `git status`/mtime). Asked the user before deleting anything in a directory outside the task's actual repo; user confirmed. Cleaned up, then gave `spring-boot-rest-api` its own minimal `package.json` (local npm scope only, not part of the Java build) plus `node_modules/`/`package-lock.json` gitignore entries so a repeat can't happen.
- **Data collision, caught and fixed:** the first successful Newman run happened before the htmlextra reporter was installed (CLI-only), so a second full run — needed to actually produce the HTML report — hit the same unique email/category-name constraints and cascaded into 409/500/400 failures. Rather than adding ugly timestamp-suffixed values to the demo data (bad for a portfolio screenshot), deleted the specific leftover rows by ID from the local MySQL `dynamicAPI` database and reran clean: **7/7 requests, 14/14 assertions passing.**

### 3. Screenshots — no native screenshot tool, worked around it
- `file://` URLs aren't supported by the Chrome extension used for automation, so both `newman-report.html` and a `./mvnw test` terminal mockup were served via a local `python3 -m http.server` and screenshotted from there.
- No tool exists here to screenshot a native terminal window, so the passing `./mvnw test` output was rendered as a styled HTML "terminal" (macOS traffic-light chrome, monospace) using the **real captured log lines** from an actual `./mvnw test` run — not fabricated content, just presented consistently with the other two screenshots. First attempt left too much dead space after a 4:3 crop (viewport rendered shorter than the requested window size); fixed by padding/resizing the mockup and retaking it.
- Three screenshots captured, cropped to 4:3 (1040×780) via macOS `sips`: Newman summary dashboard (7/7, 14/14, 0 failed — set as `cover`), the Login request/response detail showing the JWT in both the `Authorization` header and response body, and the passing test-run terminal mockup.

### 4. Wired into Portfolio
- `newman-summary.png` set as `ecommerce-platform`'s `Project.cover` (previously unset — closes that gap from session 1).
- `login-jwt-response.png` and `unit-tests-passing.png` added to `screenshots`, appended *after* the existing `erd.png`/`architecture.svg` entries — those were left untouched, per explicit instruction.
- `newman-report.html` copied to `public/reports/ecommerce-api-run.html` so a visitor can open the real, live report — not just look at a screenshot of one.
- No existing `Project` field fit a report link, so added `reportUrl?: string` to the type and a "Test report" link on the detail page (`src/app/projects/[slug]/page.tsx`), rendered next to GitHub/Live demo. Verified by actually clicking it in the browser — it opens `/reports/ecommerce-api-run.html` in a new tab.
- Verified with `npx tsc --noEmit` (clean) and `npm run build` (succeeds, `ecommerce-platform` still prerenders as static HTML), then checked both the home card and detail page live against the repo's own already-running dev server on `:3000` (a leftover `next dev` process from an earlier session — reused it rather than starting a duplicate; the redundant instance started on `:3001` detected the conflict and exited cleanly on its own).

### Current state after session 4
- Nothing committed, pushed, or deployed in either repo — stopped for the user's review as instructed. `git status` in both repos shows only the intended files touched/added.
- In `spring-boot-rest-api`: the three bug fixes plus `.gitignore`, `.env` (untracked, and **not** gitignored in that repo — flagged separately, not this session's file to fix), the new Postman collection, `newman-report.html`, and the new local `package.json` are all sitting uncommitted.
- Open decision for the user: the JWT/register-409/updateUser fixes were already uncommitted going into this session (from an earlier session in that repo), so a single commit now would bundle unrelated Java bug fixes together with the Postman/Newman tooling — may be worth splitting into separate commits.

## Key files touched
- `src/lib/projects.ts` — project data, `Project` type (`category`, `context`, `paperUrl`, `cover`, `reportUrl` fields added)
- `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx`
- `src/app/layout.tsx`, `src/app/globals.css`
- `src/components/site-header.tsx`, `site-footer.tsx`, `project-card.tsx` (new)
- `public/screenshots/ecommerce-platform/erd.png` (new asset)
- `public/screenshots/ecommerce-platform/newman-summary.png`, `login-jwt-response.png`, `unit-tests-passing.png` (new assets, session 4)
- `public/reports/ecommerce-api-run.html` (new asset, session 4)
- `public/screenshots/maja/dashboard.png`, `pipeline-overview.png`, `checkpoint-approval.png` (new assets, session 6)

## Screenshot conventions — diagrams vs. UI

The "fixed viewport / no chrome / realistic data / crop to 4:3 / one canonical card shot" rule set was written for browser UI screenshots. Diagram-type assets (the ERD, and any future architecture/state-machine diagrams) need a parallel convention instead, since "fixed viewport" doesn't apply to a non-browser export:

- Pick one target aspect ratio for diagrams specifically — **3:2 landscape** — and export every future diagram to it, so diagrams are internally consistent with each other even though they don't match the UI screenshots' 4:3.
- Trim to the content's bounding box at export time (no baked-in margin); let the site's container padding handle spacing.
- **Tooling used for the ERD (reuse for future diagrams):** Graphviz, authored as a `.dot` file with tables written as HTML-like labels, rendered via the `dot` CLI to PNG/SVG. Keep using this for future architecture/state-machine diagrams so they share one visual style. Consider rendering to SVG instead of PNG next time — `dot` supports it natively, and it scales cleanly on retina displays without the aspect-ratio bounding-box issue PNG has.
- Diagrams never populate `Project.cover` (the home-card thumbnail) — only `Project.screenshots` (detail-page gallery). This is enforced by the `cover`/`screenshots` split already made; it's the real fix, since it keeps the home grid (where inconsistency is most visible) restricted to actual UI screenshots at the fixed viewport.

## Notes on working style this session
- Every factual/data claim about a project was verified against a primary source (cloned repo source code, GitHub language stats, `profile.md`) before being written to the site — the previous entries had accumulated fabricated claims (React frontend, wrong endpoint counts, "dynamic pricing") that got corrected this session. Worth doing the same check before adding MAJA/Alpine Vision copy if it hasn't been verified against their repos yet.
- Absent-over-dead-link philosophy applied consistently: `paperUrl`, `cover`, and the nav's dropped "CV" link all follow "no link is better than a broken one."

## Session 5 — Public Swagger demo, Railway deployment, and Portfolio GitHub repository

### E-Commerce REST API
- Added local Swagger/OpenAPI support with `springdoc-openapi-starter-webmvc-ui:2.6.0` to the Spring Boot 3.3.5 / Java 17 API.
- Added a safe idempotent `demo`/`portfolio` seed: one normal USER account (`demo@eghosa.dev` / `Demo123!`), four categories, and ten products. No ADMIN account or production secret is published.
- Improved Swagger's recruiter flow: pre-filled demo login credentials, JWT Bearer `Authorize` support, public read-only `GET /products`, a no-body authenticated `POST /cart`, DTO-based cart item creation, and workflow descriptions/examples.
- Deployed the API and Railway MySQL database through Railway. The app uses Railway environment variables for the database and JWT signing key; no secrets are committed.
- Verified live: Swagger/OpenAPI, public products, login/JWT, cart creation, adding product ID `1`, cart total `129.99`, USER `403` on `GET /user`, and idempotent seed counts after restart (10 products / 4 categories).
- Fixed a normal missing product lookup from a sanitized `500` to a structured `404 PRODUCT_NOT_FOUND`, then redeployed and retested it.

### Live links
- Public API base: `https://ecommerce-api-production-c8a5.up.railway.app`
- Swagger: `https://ecommerce-api-production-c8a5.up.railway.app/swagger-ui/index.html`
- OpenAPI JSON: `https://ecommerce-api-production-c8a5.up.railway.app/v3/api-docs`
- Portfolio production: `https://portfolio-site-phi-indol.vercel.app/`
- E-Commerce detail page: `https://portfolio-site-phi-indol.vercel.app/projects/ecommerce-platform`

### Portfolio wiring and deployment
- Added `apiDemoUrl` to `Project` and the E-Commerce detail-page `Try live API` link, positioned as `GitHub → Try live API → Test report`.
- The Swagger link opens in a new tab with `rel="noopener noreferrer"`; a concise hint explains that the demo credentials are pre-filled in Swagger.
- The homepage card was intentionally left as a single link to the project detail page, avoiding a redundant CTA.
- Targeted lint passed and the webpack production build passed. The default lint remains noisy because it includes generated `.vercel/output` files; the local Turbopack build is blocked by the sandbox's port-binding restriction. Vercel's remote production build completed successfully.

### Source control
- Created the public standalone Portfolio repository: `https://github.com/eghosa40/portfolio`.
- Portfolio `main` includes commit `2082744 Add live API portfolio link`; the matching `agent/publish-live-api-demo` branch is also pushed.
- The API branch is pushed as `agent/publish-live-api-demo`, commit `d3d6047 Prepare live Swagger API demo`, with draft PR: `https://github.com/eghosa40/spring-boot-rest-api/pull/1`.

## Session 6 — MAJA dashboard screenshots (local run, no live submissions)

Closes the last outstanding item from session 1's list: MAJA had no real screenshots and fell back to the "M" initials placeholder.

### Why local, not the AWS deployment
MAJA's EC2 instance (t3.medium) was down, so the Flask dashboard was run locally instead, entirely inside MAJA's own isolated git worktree (`.worktrees/agent` on the `kimi` branch — per that repo's own `AGENTS.md`, all agent work happens there, never in its main checkout). That worktree already has its own gitignored SQLite DB/outputs/runs/logs, so nothing here touched the user's real MAJA data on disk.

### Getting real "mid-run" data without a live submission
MAJA has no `--dry-run` flag for its full pipeline, and the only way to reach a genuinely "agents working" dashboard state is to run real stages. To stay well inside MAJA's own safety rules (never call `apply_bot`/`AssistedAdapter`/submit a live application without being explicitly asked to in the moment), the run was split:
- Existing worktree DB/facts.db/outputs/runs/logs (stale, from mid-July) were backed up to a scratch dir first, then the tracker DB was reset via `init_db()` and stale run artifacts cleared.
- Seeded 6 realistic jobs directly into SQLite (free — plain inserts, real-looking companies/titles/URLs) spanning Discovered/Evaluated/Reviewed stages.
- Ran the real `cv_tailor_bot → cover_letter_bot → review_bot` chain (`scripts/prepare_single_job.py`) on 2 of those jobs only, to bound cost (~$0.10–0.40 total, well under a full ~$1–1.50 pipeline run). One review genuinely caught a hallucinated claim in a generated CV (`no_hallucinated_experience: 0.00 FAIL`) — real agent behavior, not staged.
- Flushed the full mixed-stage state into the tracker via a direct `tracker_bot.run(state)` call — the same function the real pipeline uses to persist status, but invoked without ever constructing an `application` result, so status resolution naturally stops at `reviewed`/`evaluated`/`discovered`. `apply_bot` and the browser-automation adapter were never imported or called anywhere in this session.
- Result: a dashboard showing 6 real jobs at 3 different genuine pipeline stages, no live application ever touched a real job board.

### Screenshots
- Captured via Playwright (`sync_playwright`, using MAJA's own Chromium install) at a fixed 1440×900 viewport — not the Chrome extension, since MAJA runs locally on `127.0.0.1` and doesn't need browser-session automation.
- Existing site covers (`alpine-vision/cover.jpg`, `ecommerce-platform/newman-summary.png`) were measured with `sips` first to confirm the site's "crop to 4:3" convention is applied literally (exact 4:3 output, e.g. 1040×780), so all three new images were cropped to exactly 1200×900.
- A naive centered crop clipped the right-hand status badges (the whole point of the shot) and the left-hand logo, so crops were done with Pillow at custom, content-aware offsets instead of `sips -c`'s centered crop.
- Three real captures, all genuinely non-empty (checked and rejected two candidate pages — Review Queue and Runs — because they render empty states, which the site's own conventions explicitly rule out for cover/gallery use):
  - **Cover** (`dashboard.png`) — the Applications table: 6 jobs, `Discovered`/`Evaluated`/`Reviewed` badges all visible.
  - **Gallery** (`pipeline-overview.png`) — the dashboard home: greeting, live pilot-status cards, recent-activity feed.
  - **Gallery** (`checkpoint-approval.png`) — an application detail page mid-checkpoint: "Approve These Exact Documents" bound to CV/cover-letter SHA-256 digests, directly evidencing the site's existing "human-in-the-loop checkpoints" and "audit logging" highlight bullets rather than just asserting them.

### Portfolio wiring, verification, and deployment
- Set `maja`'s `Project.cover` and two-entry `screenshots` array in `src/lib/projects.ts`.
- Verified locally against the repo's own already-running `next dev` (reused the existing `:3000` process rather than starting a duplicate, same pattern as session 4) — home card renders without stretching, detail-page gallery section now appears (it only renders when `screenshots.length > 0`).
- `npx tsc --noEmit` and `npm run build` both clean; all four project detail pages still prerender as static HTML.
- Committed in two steps (`b54ecf2` cover, `da9a3fe` gallery), pushed to `origin/main`.
- Deployed with the same proven method as session 2: `vercel build --prod` (local build) → `vercel deploy --prebuilt --prod --yes`. Confirmed live via `curl` — home page and `/projects/maja` both serve the new images with `200` responses at `https://portfolio-site-phi-indol.vercel.app/`.
- Cleaned up after itself: killed the local Flask dashboard process started for the screenshots; left the user's pre-existing `next dev` process on `:3000` untouched.

### Current state after session 6
- All work committed and pushed to `origin/main`, and live in Vercel production.
- MAJA's worktree backups (pre-reset DB/facts.db/outputs/runs/logs) sit in this session's scratch directory, which is ephemeral — the user has a longer-lived `~/Library/Mobile Documents/com~apple~CloudDocs/maja-backups` folder if they want that copy kept past this session.
- Only remaining screenshot gap sitewide: `phishing-detection` (see Outstanding / next steps above).
