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
- All four projects render correctly; three of four (`maja`, `ecommerce-platform` cover, `alpine-vision`) show initials placeholders since no real screenshots exist yet; `ecommerce-platform`'s detail page has the one real ERD image.
- `phishing-detection` has no `paperUrl` set — no dead link, but no way to read the dissertation yet either.

## Outstanding / next steps
1. **Screenshots needed**, per the agreed rules (fixed 1440×900 viewport, no browser chrome, realistic data, crop to 4:3, one canonical card shot + up to 3 detail extras):
   - ~~**Alpine Vision**~~ — done, see session 2 below.
   - **MAJA** — Flask dashboard mid-run (agents visible, not an empty/login state). Deployed to AWS EC2 — could screenshot live or run locally.
   - **E-Commerce REST API** — Postman/Insomnia request-response pairs (register → login/JWT → product/cart calls) for the card cover, plus a passing JUnit5/Mockito test-run screenshot as a detail-page extra. (Note: an `architecture.svg` diagram was added to its `screenshots` gallery in session 2, by a change already present in the working tree when that session started — not authored by that session, just carried along in its commit. Still no `cover` set for this project.)
   - **Phishing Detection** — export real charts (confusion matrix, accuracy comparison) from the training notebook via `savefig(dpi=200)`, not notebook UI screenshots.
2. **Dissertation `paperUrl`** — get the PDF or an institutional repo link from the user, then wire it into the "Read the dissertation" link that's already built and waiting (`src/app/projects/[slug]/page.tsx`).
3. Once real cover images exist, set `Project.cover` per entry. Done for `alpine-vision`; still unset for `maja`, `ecommerce-platform`, `phishing-detection`.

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
- The large pre-existing unrelated staged changes at the `~/Programming` repo root are still sitting there, untouched — flagging again in case the user wants to address that separately.

## Key files touched
- `src/lib/projects.ts` — project data, `Project` type (`category`, `context`, `paperUrl`, `cover` fields added)
- `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx`
- `src/app/layout.tsx`, `src/app/globals.css`
- `src/components/site-header.tsx`, `site-footer.tsx`, `project-card.tsx` (new)
- `public/screenshots/ecommerce-platform/erd.png` (new asset)

## Screenshot conventions — diagrams vs. UI

The "fixed viewport / no chrome / realistic data / crop to 4:3 / one canonical card shot" rule set was written for browser UI screenshots. Diagram-type assets (the ERD, and any future architecture/state-machine diagrams) need a parallel convention instead, since "fixed viewport" doesn't apply to a non-browser export:

- Pick one target aspect ratio for diagrams specifically — **3:2 landscape** — and export every future diagram to it, so diagrams are internally consistent with each other even though they don't match the UI screenshots' 4:3.
- Trim to the content's bounding box at export time (no baked-in margin); let the site's container padding handle spacing.
- **Tooling used for the ERD (reuse for future diagrams):** Graphviz, authored as a `.dot` file with tables written as HTML-like labels, rendered via the `dot` CLI to PNG/SVG. Keep using this for future architecture/state-machine diagrams so they share one visual style. Consider rendering to SVG instead of PNG next time — `dot` supports it natively, and it scales cleanly on retina displays without the aspect-ratio bounding-box issue PNG has.
- Diagrams never populate `Project.cover` (the home-card thumbnail) — only `Project.screenshots` (detail-page gallery). This is enforced by the `cover`/`screenshots` split already made; it's the real fix, since it keeps the home grid (where inconsistency is most visible) restricted to actual UI screenshots at the fixed viewport.

## Notes on working style this session
- Every factual/data claim about a project was verified against a primary source (cloned repo source code, GitHub language stats, `profile.md`) before being written to the site — the previous entries had accumulated fabricated claims (React frontend, wrong endpoint counts, "dynamic pricing") that got corrected this session. Worth doing the same check before adding MAJA/Alpine Vision copy if it hasn't been verified against their repos yet.
- Absent-over-dead-link philosophy applied consistently: `paperUrl`, `cover`, and the nav's dropped "CV" link all follow "no link is better than a broken one."
