# Portfolio Roadmap

Plan for [`toaster42/personalpage`](https://github.com/toaster42/personalpage) ([live site](https://toaster42.github.io/personalpage/)).

## Direction

- **Audience:** Mixed — a fast, scannable overview up front for anyone landing on the page, paired with deep-dive write-ups for technical readers and peers.
- **Architecture:** Stay **zero-build static HTML, CSS, and vanilla JS** on GitHub Pages (`.nojekyll`, relative asset paths). No bundler or SSG until content volume genuinely justifies it.
- **Repo Visibility Principle:** Keep **Public** / **Private** badges accurate; only link repositories that are actually public. Private R&D repos earn public write-ups while keeping source private.
- **Maintenance Cadence:** **Milestone-driven** — update copy, visibility badges, and write-ups when a project hits a meaningful milestone (new `LN-NNNN` entry, release, or public launch).
- **Domain & Contact:** Stay on `https://toaster42.github.io/personalpage/` for now; keep GitHub profile + Copy URL CTAs without adding a custom domain yet.

---

## Now

Ship the current refresh and baseline discoverability/quality upgrades.

- [x] Sync `master` with PR #1 (`feat/portfolio-site`) and audit live GitHub visibility for all 6 featured repos:
  - Public: `0g-factory`, `CinchRT`, `GlidePad`
  - Private: `labassistant`, `FlashAlignRT`, `dorky`
- [x] Refresh **Dorky** card, modal, and `README.md` copy to reflect shipped work (Dory 2.0 4B Vulkan iGPU port, Gated DeltaNet / loop-conditioning fusions, Pixel Fold adb benchmark `LN-0010`, and `eval-quant.ps1` quant eval suite `LN-0011`).
- [x] Add core SEO & social-sharing metadata to `index.html` and root:
  - Canonical URL (`https://toaster42.github.io/personalpage/`)
  - Open Graph / Twitter Card image (`assets/og-card.png`, 1200×630) + `og:url`, `og:image`, `twitter:card`
  - `sitemap.xml` and `robots.txt`
- [x] Run a focused polish & accessibility pass on the current static site:
  - Mobile layout check and light/dark contrast audit
  - Keyboard/focus handling check for the category filter bar and `<dialog>` modal
  - Keep `node --check script.js` clean and confirm zero links to private repos
- [ ] Ship the Now batch via a feature branch + PR (pending review).

---

## Next

Add depth for technical readers, real visuals, and lightweight observability.

- [ ] Publish **1–2 real technical write-ups** as standalone static HTML pages under `notes/` (linked from project modals and a compact "Write-ups" section), keeping private source code private:
  - Candidate 1: **Dorky** — Dory 2.0 4B Vulkan iGPU/Pixel Fold port, Gated DeltaNet & loop-conditioning fusions, `LN-0010` benchmark results, and `LN-0011` quant eval findings
  - Candidate 2: **FlashAlignRT** — TFLite graph-patching refusal-direction ablation pipeline and compact `.fabdiff` format
- [ ] Replace or augment SVG schematics with **real screenshots / short GIFs / benchmark plots** for shipped projects (starting with CinchRT, GlidePad, and Dorky benchmarks).
- [ ] Add **privacy-friendly, cookie-free analytics** (choose one: Cloudflare Web Analytics or GoatCounter) and document the toggle/opt-out in `README.md`.
- [ ] Add a lightweight contact/links note in the About section if a preferred non-GitHub contact channel is needed.
- [ ] Add a minimal CI sanity workflow (`.github/workflows/check.yml`) running `node --check script.js` and verifying internal links and absence of hardcoded private-repo URLs.

---

## Later

Explore only if milestones and reader traffic justify the extra complexity.

- [ ] Expand `notes/` into a fuller lab-notes index (with an RSS feed and optional JSON-LD `Person` / `SoftwareSourceCode` structured data).
- [ ] Flip visibility badges and add GitHub links as any private repos (`labassistant`, `FlashAlignRT`, `dorky`) are prepared for public release.
- [ ] Consider interactive mini-demos or benchmark visualizers (e.g., interactive Dory 2.0 quant-eval chart or GlidePad minimum-jerk trajectory canvas) if they add clear value without slowing initial load.
- [ ] Revisit a custom domain, dedicated `/now` page, or resume/CV link only if hiring or speaking outreach becomes a priority.
- [ ] Re-evaluate a minimal SSG (e.g., Eleventy or Astro) only if maintaining standalone HTML write-ups becomes tedious (e.g., > 6–8 pages).

---

## Milestone Update Checklist

Whenever a featured project ships a notable milestone:

1. Verify GitHub visibility (`gh repo view <owner>/<repo> --json visibility`).
2. Update the card/modal copy in `index.html`, `script.js`, and `README.md` (and `hero-stats` counts if public/total counts change).
3. Add or update the corresponding write-up under `notes/` once it exists.
4. Run `node --check script.js` and confirm no links point to private repos.
5. Update `sitemap.xml` if pages were added, then push via branch/PR.
