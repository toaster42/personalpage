<img src="assets/favicon.svg" width="56" height="56" alt="Mike Troester monogram">

# Mike Troester (`@toaster42`) — Personal Portfolio

A lightweight, zero-build static portfolio site designed for **GitHub Pages**, highlighting work across:

- **Agent Skill Plugins:** [0G Factory](https://github.com/toaster42/0g-factory) · LabAssistant *(private)*
- **Applications:** [CinchRT](https://github.com/toaster42/CinchRT) · [GlidePad](https://github.com/toaster42/GlidePad) · [Light Patterns](https://light-patterns.vercel.app/) ([source](https://github.com/toaster42/Light-Patterns))
- **AI/ML Research:** FlashAlignRT *(private)* · Dorky *(private — Dory 2.0 4B Vulkan iGPU/Android port, Gated DeltaNet & loop-conditioning fusions, and quant eval suite)*

## Panther desktop

- Browse seven projects in Finder, filter by folder, search by name or technology, and open project details with a click or Enter.
- Applications, Android and iOS all open the same Applications folder. Each project lists its supported platforms.
- Read [Dory 2.0 on a Pixel Fold](notes/dorky.html) from Write-ups or the Dorky dialog.
- Drag the Finder and Post-it title bars on desktop. Use Window → Arrange windows to reset them. On small screens the windows stack.
- Click the yellow button to minimize Finder into the Dock. Click the Finder icon to restore it. Hold Shift during either click for slow-motion **Steve mode**. Reduced motion skips the animation.
- Switch between icon and list views or change the light/dark theme from View. File → Copy URL copies the current folder link.
- Static HTML, CSS, inline SVG and vanilla JavaScript. No build step or external fonts. GitHub Pages metadata includes a canonical URL, social card, sitemap and robots file.

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Local checks

Run these from the repository root with Node.js and Python 3 installed.

```bash
node --check script.js
python3 scripts/check_site.py
```

GitHub Actions runs both checks on pull requests and pushes to `master`. The offline checker verifies local HTML links, fragments, assets, project dialog links, sitemap entries and the robots sitemap reference. It also scans site files and documentation for known private repository URLs. Update the list in `scripts/check_site.py` when repository visibility changes.

## Deploying to GitHub Pages

1. Make sure the repository is public (or on a GitHub plan that supports Pages for private repos).
2. Commit and push to `master` (or your default branch).
3. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch**, select `master` and `/ (root)`, then save.
