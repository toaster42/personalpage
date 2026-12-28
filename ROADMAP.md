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
- [x] Ship the Now batch via [PR #3](https://github.com/toaster42/personalpage/pull/3).

---

## Next

Add depth for technical readers, real visuals, and lightweight observability.

- [x] Expand [Dory 2.0 under a deadline](notes/dorky.html) with desktop completion budgets and conversation recovery tests alongside the Pixel Fold and quantization results.
- [x] Add [FlashAlignRT and the cost of shorter answers](notes/flashalignrt.html) covering TFLite graph editing, compact `.fabdiff` patches and factual accuracy on development questions.
- [ ] Review the [research notes index](notes/index.html) and [RSS feed](notes/feed.xml) before publication. Keep the three article URLs and Finder shortcuts stable.
- [ ] Replace or augment SVG schematics with **real screenshots / short GIFs / benchmark plots** for shipped projects (starting with CinchRT, GlidePad, and Dorky benchmarks).
- [ ] Add **privacy-friendly, cookie-free analytics** (choose one: Cloudflare Web Analytics or GoatCounter) and document the toggle/opt-out in `README.md`.
- [ ] Add a lightweight contact/links note in the About section if a preferred non-GitHub contact channel is needed.
- [x] Add a minimal CI sanity workflow (`.github/workflows/check.yml`) running `node --check script.js` and verifying internal links and absence of hardcoded private-repo URLs.

---

## Later

Explore only if milestones and reader traffic justify the extra complexity.

- [ ] Consider JSON-LD `Person` / `SoftwareSourceCode` structured data.
- [ ] Flip visibility badges and add GitHub links as any private repos (`labassistant`, `FlashAlignRT`, `dorky`) are prepared for public release.
- [ ] Consider interactive mini-demos or benchmark visualizers (e.g., interactive Dory 2.0 quant-eval chart or GlidePad minimum-jerk trajectory canvas) if they add clear value without slowing initial load.
- [ ] Revisit a custom domain, dedicated `/now` page, or resume/CV link only if hiring or speaking outreach becomes a priority.
- [ ] Re-evaluate a minimal SSG (e.g., Eleventy or Astro) only if maintaining standalone HTML write-ups becomes tedious (e.g., > 6–8 pages).

---

## Milestone Update Checklist

Whenever a featured project ships a notable milestone:

1. Verify GitHub visibility (`gh repo view <owner>/<repo> --json visibility`).
2. Update the card/modal copy in `index.html`, `script.js`, and `README.md` (and `hero-stats` counts if public/total counts change).
3. For a write-up, use the [research notes checklist](#research-notes-checklist) below.
4. Run `node --check script.js` and `python3 scripts/check_site.py`. Check the sitemap and confirm no links point to private repos.
5. In the PR, record which public sources and caveats were checked. Track approval, merge and live verification separately.

## Research notes checklist

The index and RSS feed are hand-edited alongside the articles. Both list the public Finder write-ups in order of first publication.

| Article | First merge to the default branch | Evidence and limits to preserve |
| --- | --- | --- |
| [FlashAlignRT](notes/flashalignrt.html) | 26 Dec 2026 · `742d40a` | The development comparison used AI reviewers. Keeping required facts did not rule out new issues. The holdout stayed closed. |
| [ToasterOS](notes/toasteros.html) | 26 Dec 2026 · `1c8c66a` | Check the v1.0.0 release and the file inventory at `b554133`. File sizes describe committed bytes before HTTP compression. |
| [Dory](notes/dorky.html) | 24 Dec 2026 · `b93019e` | Updated 26 Dec in `742d40a`. Keep the desktop generation budget separate from the single phone sweep without cooldown. |

1. Before changing a claim, compare it with the cited public article and its underlying report or release. Check the configuration, denominator, units and limits. Leave unsupported changes out. Only copy public summaries into the index and feed. Keep private evidence, local paths and unpublished results out of the site and PR.
2. Verify that `origin/main` includes the relevant merges, then check the byline against `git log --first-parent --format="%h %cI %s" origin/main -- notes/`. For the initial archive, the first merge timestamp in GMT supplies RSS `pubDate` as a proxy for publication. It does not establish deployment time. For new notes use the agreed publication timestamp. Keep the canonical URL as the permanent GUID. On revision preserve both fields, show a separate updated date and change the article’s sitemap date for substantive edits.
3. Compare titles, dates and summaries across the article, index and RSS. Run the offline site checker. Tab through Finder, RSS and each heading link, activate with Enter, then check the return links. Verify visible focus and readable text without horizontal scrolling at 320 CSS pixels, with scripts disabled and in both themes.
