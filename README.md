<img src="assets/favicon.svg" width="56" height="56" alt="Mike Troester monogram">

# Mike Troester (`@toaster42`) — Personal Portfolio

A lightweight, zero-build static portfolio site designed for **GitHub Pages**, highlighting work across:

- **Agent Skill Plugins:** [0G Factory](https://github.com/toaster42/0g-factory) · LabAssistant *(private)*
- **Android Apps:** [CinchRT](https://github.com/toaster42/CinchRT) · [GlidePad](https://github.com/toaster42/GlidePad)
- **AI/ML Research:** FlashAlignRT *(private)* · Dorky *(private — Dory 2.0 4B Vulkan iGPU/Android port, Gated DeltaNet & loop-conditioning fusions, and quant eval suite)*

## Features

- Pure static HTML, CSS, and vanilla JavaScript — zero build step, relative paths, and `.nojekyll` ready for GitHub Pages.
- Core SEO and social-sharing metadata: canonical URL, Open Graph / Twitter Cards with a 1200×630 `assets/og-card.png`, `sitemap.xml`, and `robots.txt`.
- Dark/light theme toggle persisted in `localStorage` and respecting `prefers-color-scheme`.
- Calm, GPU-composited effects (respecting `prefers-reduced-motion`):
  - Subtle hero constellation canvas that pauses offscreen
  - Animated category filter bar with sliding pill indicator and arrow-key navigation
  - Card hover spotlight glow, subtle 3D micro-tilt, and animated SVG schematics
  - Scroll progress rail and staggered section reveals
  - Accessible `<dialog>` detail modal for each project with keyboard activation and focus restoration

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Make sure the repository is public (or on a GitHub plan that supports Pages for private repos).
2. Commit and push to `master` (or your default branch).
3. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch**, select `master` and `/ (root)`, then save.
