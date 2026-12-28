<img src="assets/favicon.svg" width="56" height="56" alt="Mike Troester monogram">

# Mike Troester (`@toaster42`) — Personal Portfolio

A lightweight, zero-build static portfolio site designed for **GitHub Pages**, highlighting work across:

- **Agent Skill Plugins:** [0G Factory](https://github.com/toaster42/0g-factory) · LabAssistant *(private)*
- **Applications:** [CinchRT](https://github.com/toaster42/CinchRT) (on-device LiteRT coding with inline diff previews and human approval gates) · [GlidePad](https://github.com/toaster42/GlidePad) (local Wi-Fi UDP or native Bluetooth HID with minimum-jerk touch smoothing) · [Light Patterns](https://light-patterns.vercel.app/) ([source](https://github.com/toaster42/Light-Patterns)) · [ToasterOS](https://github.com/toaster42/ToasterOS)
- **AI/ML Research:** [FlashAlignRT](notes/flashalignrt.html) (compiled model steering and factual accuracy) and [Dorky](notes/dorky.html) (Dory 2.0 4B Vulkan inference, a desktop deadline study, a separate Pixel Fold sweep and conversation history). Both repositories are private.

## Panther desktop

- Move the pointer along the desktop Dock to magnify nearby icons. Tab through the Dock to see each label without magnification. Reduced motion keeps the labels and skips magnification and launch bounces.
- Launch Preview from the Dock or select View screenshots in Light Patterns or ToasterOS. The four PNGs load on first use. Use the arrow keys to browse, + and - to zoom, 1 for actual size, 0 to fit, and Escape to close. Drag the lower-right corner to resize on desktop.

- Browse eight projects in Finder, filter by folder, search by name or technology, and open project details with a click or Enter.
- Applications, Android and iOS all open the same Applications folder. Each project lists its supported platforms.
- Read [How ToasterOS boots in a browser](notes/toasteros.html) from Write-ups, the ToasterOS dialog, or Terminal. Open Terminal from the article to try the commands in a new tab.
- Open the FlashAlignRT and Dorky articles from Write-ups, Finder search, or their project dialogs.
- Browse [Research notes](notes/index.html) or subscribe to the [RSS feed](notes/feed.xml) from Finder’s status bar. The index works without JavaScript.
- Drag the Finder and Post-it title bars on desktop. Use Window → Arrange windows to reset them. On small screens the windows stack.
- Click the yellow button to minimize Finder into the Dock. Click the Finder icon to restore it. Hold Shift during either click for slow-motion **Steve mode**. Reduced motion skips the animation.
- Switch between icon and list views or change the light/dark theme from View. File → Copy URL copies the current folder link.
- Static HTML, CSS, inline SVG and vanilla JavaScript. No build step or external fonts. GitHub Pages metadata includes a canonical URL, social card, sitemap and robots file.

## Terminal

Open the black prompt icon in the Dock to boot ToasterOS. Agent Tools has a red toolbox icon. Terminal loads about 5.5 MB on demand and runs a real Linux guest with 64 MiB of guest RAM in a dedicated Web Worker. Use HTTP or HTTPS, including for local preview.

Try `about`, `projects`, `cat projects/Light-Patterns/README.txt`, `neofetch`, `coffee`, `steve` or `sudo make me a sandwich`. Use Shift+Tab to leave the terminal input. Minimize to keep the session or use `exit` or the red button to discard it.

The shell runs as root inside a disposable Buildroot guest. The portfolio loads its own assets and copies public project descriptions into a memory-backed share. The running shell works offline. Reloading the page or starting a new session may require connectivity. There is no remote shell, network relay, persistent disk or connection to the visitor's personal files. The guest and firmware come from [ToasterOS 1.0.0](https://github.com/toaster42/ToasterOS/releases/tag/v1.0.0). [Download the build sources and notices](https://github.com/toaster42/ToasterOS/releases/download/v1.0.0/ToasterOS-source.tar) separately (171 MB). See [Terminal dependencies](terminal/README.md).

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Local checks

Run these from the repository root with Node.js and Python 3 installed.

```bash
node --check script.js
node scripts/check_terminal.cjs
python3 scripts/check_site.py
```

GitHub Actions uses Node 24 on pull requests and pushes to `master`. The terminal check boots the guest, reads a project file, runs the Steve Burke Easter egg, checks exit and enforces the 10 MB budget. The offline site checker verifies local HTML links, fragments, assets, project dialog links, sitemap entries and the robots sitemap reference. It also scans site files and documentation for known private repository URLs. Update the list in `scripts/check_site.py` when repository visibility changes.

The same checker verifies RSS discovery, channel metadata, article coverage, canonical links, GUIDs and dates. Follow the [research notes checklist](ROADMAP.md#research-notes-checklist) when updating an article.

## Deploying to GitHub Pages

1. Make sure the repository is public (or on a GitHub plan that supports Pages for private repos).
2. Commit and push to `master` (or your default branch).
3. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch**, select `master` and `/ (root)`, then save.
