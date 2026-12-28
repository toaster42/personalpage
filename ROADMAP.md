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
- [x] Add the [research notes index](notes/index.html) and [RSS feed](notes/feed.xml) in [PR #22](https://github.com/toaster42/personalpage/pull/22). The [research notes checklist](#research-notes-checklist) records the merged links and the checks to repeat when a write-up changes.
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

The index and RSS feed are hand-edited alongside the articles. Both list the public Finder write-ups newest first by first-publication timestamp.

### Merged baseline

[PR #22](https://github.com/toaster42/personalpage/pull/22) added the index, feed, Finder status links and RSS autodiscovery (`cb6836c`). [PR #23](https://github.com/toaster42/personalpage/pull/23) added SPEC-001’s exact canonical and sitemap coverage checks (`9804f47`). [PR #24](https://github.com/toaster42/personalpage/pull/24) updated the review instructions to use `origin/main`.

Local review of `origin/main` at `0df9a9d` confirmed that Finder, the index and the feed cover the same three articles. The index and feed agree on order, titles and summaries. The article canonicals, permanent RSS GUIDs and sitemap entries agree. RSS autodiscovery is present on the homepage, index and all three write-ups.

| Article | First merge to the default branch | Evidence and limits to preserve |
| --- | --- | --- |
| [FlashAlignRT](notes/flashalignrt.html) | 26 Dec 2026 · `742d40a` | The development comparison used AI reviewers. Keeping required facts did not rule out new issues. The holdout stayed closed. |
| [ToasterOS](notes/toasteros.html) | 26 Dec 2026 · `1c8c66a` | Check the v1.0.0 release and the file inventory at `b554133`. File sizes describe committed bytes before HTTP compression. |
| [Dory](notes/dorky.html) | 24 Dec 2026 · `b93019e` | Updated 26 Dec in `742d40a`. Keep the desktop generation budget separate from the single phone sweep without cooldown. |

### Link checklist for write-up changes

- [ ] Derive the article list from the homepage’s Finder `a[data-note]` links. Include every published article once in `notes/index.html` and once in `notes/feed.xml`. Keep both in newest-first order by the original publication timestamp.
- [ ] Check Finder’s status links to `notes/index.html` and `notes/feed.xml`, the index’s Subscribe via RSS and Finder links, and each article’s links back to Finder and Research notes. Keep the `#write-ups` destination and existing article paths stable.
- [ ] Check that the homepage, index and every article declare an RSS alternate link with type `application/rss+xml` that resolves to `/personalpage/notes/feed.xml`. The RSS channel link should match the index canonical (`/personalpage/notes/`), and the Atom self link should point to the feed itself.
- [ ] Match each article’s one absolute HTTPS canonical exactly to its RSS item link, permanent GUID and sole sitemap entry. Confirm `robots.txt` points to the root sitemap.
- [ ] Match titles, dates and public summaries to their source articles. Check the initial archive’s GMT publication timestamps against `git log --first-parent --format="%h %cI %s" origin/main -- notes/`. Keep the original `pubDate` and GUID on revision. Use a separate updated byline and revise the sitemap’s `lastmod` for substantive edits.
- [ ] Check claims against the cited public article or release, including configuration, denominator, units and limitations. Keep private repository URLs, local paths and unpublished evidence out of the index and feed.

The existing offline checker (`scripts/check_site.py`) covers link targets, feed metadata, inventory, order, dates and URL consistency. For a future presentation review, tab through Finder, RSS, article headings and return links. Check visible focus and readable layout at 320 CSS pixels in both themes, including the static index with scripts disabled.
