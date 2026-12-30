const PROJECTS = {
  '0g-factory': {
    title: '0G Factory',
    subtitle: 'Human-Gated Software Production House Plugin',
    category: 'Agent Skill Plugin',
    visibility: 'Public · Active',
    description:
      'A plugin for Antigravity and Android Studio containing an automated, stack-agnostic, human-gated Software Production House with a built-in Capture → Synthesize → Promote (Kaizen) continuous-improvement loop.',
    highlights: [
      'Gate 1 (Spec & Plan) and Gate 2 (Release Packet) checkpoints enforced with rules and lifecycle hooks.',
      'Autonomous Architect → Builder → Reviewer → QA orchestration across parallel worktrees or sequential single-agent mode.',
      'Stack-agnostic project detection with bounded remediation loops and verified completion receipts.',
      'Kaizen continuous-improvement loop capturing high-signal lessons into human-gated promotion proposals.',
    ],
    tags: ['Python', 'PowerShell', 'SKILL.md', 'Antigravity', 'Android Studio', 'Kaizen'],
    links: [
      { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/0g-factory' },
      { label: 'Live Project Page ↗', href: 'https://toaster42.github.io/0g-factory/' },
    ],
  },
  labassistant: {
    title: 'LabAssistant',
    subtitle: 'Modular Digital Lab Notebook Plugin',
    category: 'Agent Skill Plugin',
    visibility: 'Private Repo · Active',
    description:
      'A modular digital lab notebook plugin for software, ML, and data-science R&D repositories. Backed by a zero-dependency Python 3.10+ stdlib helper engine (labkit.py) and compatible with any agent supporting SKILL.md.',
    highlights: [
      'Six focused skills: lab-init, lab-log, lab-audit, lab-query, lab-report, and lab-monograph.',
      'Append-only LN-NNNN experiment entries with git/version metadata, secret redaction, and large-artifact pointers.',
      'Deterministic integrity checks for hash chains/signatures, git-drift, output-drift, freshness, and secret hygiene.',
      'Transforms fact-locked Canonical Research Dossiers into academic LaTeX/BibTeX papers, briefs, or memos without metric drift.',
    ],
    tags: ['Python 3.10+', 'Stdlib', 'SKILL.md', 'Antigravity', 'LaTeX', 'Reproducibility'],
    note: 'Source repository is currently private.',
  },
  cinchrt: {
    title: 'CinchRT',
    subtitle: 'On-Device Agentic Mobile Coding Harness',
    category: 'Android App',
    visibility: 'Public · Active Dev',
    description:
      'Brings full agentic software development to mobile devices around a local-first architecture powered by LiteRT. Inspect repositories, plan changes, apply diffs, and run tests directly from a phone or foldable.',
    highlights: [
      'Local .litertlm model runtime integration with Termux execution and SAF model import/export.',
      'Multi-step agent loop with inline diff previews, HITL approval gates, collapsible thinking traces, and tool timelines.',
      'Connectivity-aware web search and URL retrieval tools with SSRF and DNS-pinning protections.',
      'MCP client support (Termux stdio + Streamable HTTP/SSE) plus custom user-defined tool definitions.',
    ],
    tags: ['Kotlin', 'Android', 'LiteRT', 'Termux', 'MCP', 'Foldables'],
    links: [{ label: 'View on GitHub ↗', href: 'https://github.com/toaster42/CinchRT' }],
  },
  glidepad: {
    title: 'GlidePad',
    subtitle: 'Ultra-Low-Latency Wireless Trackpad & Macro Deck',
    category: 'Android App',
    visibility: 'Public · Active',
    description:
      'Transforms an Android phone, tablet, or Chromebook into a precision wireless trackpad, keyboard, and macro deck for Windows, macOS, Linux, and ChromeOS hosts.',
    highlights: [
      'Kinematic multi-touch engine using Flash & Hogan minimum-jerk trajectory modeling and natural tremor smoothing.',
      'Dual connectivity: sub-5ms local Wi-Fi UDP streaming (:8089) and native driverless Bluetooth HID pairing.',
      'Full virtual keyboard with latching sticky modifier keys (Ctrl, Alt, Shift, Win), media controls, and custom macros.',
      'Cross-platform Python PC receiver plus resizable freeform ChromeOS window support.',
    ],
    tags: ['Kotlin', 'Python', 'UDP', 'Bluetooth HID', 'ChromeOS', 'Android'],
    links: [{ label: 'View on GitHub ↗', href: 'https://github.com/toaster42/GlidePad' }],
  },
  'light-patterns': {
    title: 'Light Patterns',
    subtitle: 'Guides for exporting data, switching services and canceling subscriptions',
    category: 'Web App',
    visibility: 'Public · Live',
    description: 'Install the guide catalog to search it offline.',
    highlights: [
      'On reviewed cookie banners, click the companion Chromium extension to give Accept and Reject equal prominence.',
      'Undo the change to restore the original banner.',
    ],
    tags: ['PWA', 'Offline search', 'Chromium extension', 'Cookie banners'],
    links: [
      { label: 'Open Light Patterns ↗', href: 'https://light-patterns.vercel.app/' },
      { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/Light-Patterns' },
    ],
  },
  toasteros: {
    title: 'ToasterOS',
    subtitle: 'A tiny Linux distribution for the browser',
    category: 'Operating System',
    visibility: 'Public · v1.0.0',
    description: 'Open Terminal in the Dock to boot a real Linux shell on this device.',
    highlights: [
      'A 2.43 MB Linux image with a BusyBox shell, built with Buildroot.',
      'The browser runs v86 in a worker with 64 MiB of guest RAM and a temporary filesystem.',
      'Type projects to explore the portfolio. Closing Terminal erases the session.',
    ],
    tags: ['Linux', 'Buildroot', 'BusyBox', 'WebAssembly', 'v86'],
    links: [
      { label: 'How ToasterOS boots in a browser', href: './notes/toasteros.html' },
      { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/ToasterOS' },
      { label: 'Downloads and sources ↗', href: 'https://github.com/toaster42/ToasterOS/releases/tag/v1.0.0' },
    ],
  },
  flashalignrt: {
    title: 'FlashAlignRT',
    subtitle: 'Steering Gemma 4 E4B and checking factual accuracy',
    category: 'AI/ML Research',
    visibility: 'Private Repo · Research',
    description:
      'FlashAlignRT changes how a compiled language model responds. I tested whether it could shorten answers while preserving the facts.',
    highlights: [
      'Retuning two layers took a median of 0.7272 seconds across three Windows trials.',
      'A 95,188-byte .fabdiff patch reproduced the target bundle exactly from the original model.',
      'Detailed answers kept all 48 required facts. Two AI reviewers flagged new issues on 13 of 24 development topics.',
    ],
    tags: ['Python', 'LiteRT', 'TFLite', 'FlatBuffers', 'Gemma 4', 'Interpretability', 'Activation steering', 'Factuality'],
    links: [{ label: 'Read the FlashAlignRT write-up', href: './notes/flashalignrt.html' }],
  },
  dorky: {
    title: 'Dorky',
    subtitle: 'Dory 2.0 4B on a Radeon 680M and Pixel Fold',
    category: 'AI/ML Research',
    visibility: 'Private Repo · Research',
    description:
      'How often does a faster model finish a correct answer in time? I ported Dory to Vulkan and tested generation speed, deadlines and conversation history.',
    highlights: [
      'Two-loop desktop generation rose from 3.8 to 20.4 tokens/s across hardware and software changes.',
      'One loop finished 20 of 36 requests correctly within 30 seconds of decoding on a shared desktop.',
      'On the Pixel Fold, one loop reached 6.4 tokens/s and fell to 4.0 on repeat.',
    ],
    tags: ['Vulkan', 'Dory 2.0', 'Gated DeltaNet', 'Android', 'Pixel Fold', 'Quantization', 'Speculative decoding'],
    links: [{ label: 'Read the Dorky write-up', href: './notes/dorky.html' }],
  },
};

const FEATURED_PROJECTS = {
  "cinchrt": {
    "image": "./assets/project-cards/cinchrt.svg",
    "caption": "On-device coding",
    "summary": "The local LiteRT workflow supports inline diff previews and human approval gates."
  },
  "glidepad": {
    "image": "./assets/project-cards/glidepad.svg",
    "caption": "Wi-Fi and Bluetooth",
    "summary": "The trackpad supports local Wi-Fi UDP or native Bluetooth HID, with minimum-jerk touch smoothing."
  },
  "dorky": {
    "image": "./assets/project-cards/dorky.svg",
    "caption": "Vulkan inference research",
    "summary": "The Dory 2.0 4B Vulkan port was followed by a desktop deadline study on a Ryzen 7 7735HS with a Radeon 680M iGPU. The Pixel Fold sweep is a separate experiment."
  }
};

const byId = (id) => document.getElementById(id);
const finder = byId('finder');
const paper = byId('about');
const grid = byId('projects');
const search = byId('search');
const dialog = document.querySelector('dialog');
const folders = [...document.querySelectorAll('.side a')];
const items = [...grid.querySelectorAll('[data-project], [data-note]')];
const mobile = matchMedia('(max-width: 740px)');
let folder = 'projects';
let trail = [];
let cursor = -1;

function updateGrid() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const item of items) {
    const project = PROJECTS[item.dataset.project || item.dataset.note];
    const text = project
      ? [item.textContent, project.title, project.subtitle, project.category, ...project.tags].join(' ')
      : item.textContent;
    const inFolder = item.hasAttribute('data-note')
      ? folder === 'write-ups'
      : folder === 'projects' || item.dataset.group === folder;
    item.hidden = query ? !text.toLowerCase().includes(query) : !inFolder;
    if (!item.hidden) count++;
  }
  // Platform shortcuts share the first matching folder's title and selection.
  const current = folders.find((link) => link.hash === '#' + folder);
  for (const link of folders) {
    if (link === current && !query) {
      link.setAttribute('aria-current', 'page');
      byId('title').textContent = link.textContent.trim();
    } else link.removeAttribute('aria-current');
  }
  if (query) byId('title').textContent = 'Search results';
  byId('empty').hidden = !!count;
  byId('status').textContent = count + ' item' + (count === 1 ? '' : 's');
  byId('back').disabled = cursor <= 0;
  byId('forward').disabled = cursor >= trail.length - 1;
  grid.scrollTop = 0;
}
function openFolder(key, record = true) {
  if (key === 'android' || key === 'ios') key = 'applications';
  if (key === 'about') {
    showPaper();
    return;
  }
  if (!folders.some((a) => a.hash === '#' + key)) key = 'projects';
  if (record && trail[cursor] !== key) {
    cursor++;
    trail.splice(cursor, trail.length, key);
  }
  folder = key;
  if (finder.hidden) bounce(dockFinder);
  finder.hidden = false;
  applyWindowLayout(finder);
  if (session || !preview.hidden) raise(finder);
  revealFinder();
  search.value = '';
  updateGrid();
  if (mobile.matches && record && cursor > 0) finder.scrollIntoView({ block: 'nearest' });
}
function showPaper() {
  if (paper.hidden) bounce(dock.querySelector('[href="#about"]'));
  paper.hidden = false;
  applyWindowLayout(paper);
  raise(paper);
  if (mobile.matches) paper.scrollIntoView({ block: 'nearest' });
}
function showDialog(title, content) {
  byId('heading').textContent = title;
  byId('detail').innerHTML = content;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function showProject(key) {
  const p = PROJECTS[key];
  const featured = FEATURED_PROJECTS[key];
  // Only static project data goes into this template.
  const milestone = featured
    ? `<div class="featured-project-detail">
        <img src="${featured.image}" width="160" height="100" alt="">
        <div><p><strong>${featured.caption}</strong></p><p>${featured.summary}</p></div>
      </div>`
    : '';
  showDialog(
    p.title,
    `${milestone}<strong>${p.subtitle}</strong><p>${p.category} · ${p.visibility}</p>
 <p>${p.description}</p><ul>${p.highlights.map((h) => '<li>' + h + '</li>').join('')}</ul>
 <p>${p.tags.join(' · ')}</p>
 ${(p.links || []).map((link) => '<a class="aqua" href="' + link.href + '">' + link.label + '</a>').join(' ')}
 ${screenshots.some(shot => shot.project === key)
    ? '<button class="aqua open-preview" data-action="preview" data-gallery="' + key + '">View screenshots</button>'
    : ''}
 ${p.note ? '<p>' + p.note + '</p>' : ''}`,
  );
}
function setView(list) {
  grid.classList.toggle('list', list);
  for (const button of finder.querySelectorAll('.tools [data-action]')) {
    if (button.dataset.action !== 'theme')
      button.setAttribute('aria-pressed', String((button.dataset.action === 'rows') === list));
  }
}
function resetPosition(win) {
  win.style.left = '';
  win.style.top = '';
  win.style.zIndex = '';
}
const dockFinder = document.querySelector('.dock a[href="#projects"]');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const dock = document.querySelector('.dock');

const preferences = byId('preferences');
const preferencesIcon = byId('preferences-icon');
const preferencesForm = byId('preferences-form');
const defaults = {
  wallpaper: 'aqua', color: '#34465c', dockSize: 'standard', magnification: 'standard',
  bounce: true, autoHide: false, theme: 'light', accent: 'aqua',
  reduceMotion: false, effect: 'genie', speed: 'standard',
};
const preferenceKey = 'portfolio-preferences';
const settings = { ...defaults };
try {
  if (localStorage.getItem('portfolio-theme') === 'dark') settings.theme = 'dark';
  const saved = JSON.parse(localStorage.getItem(preferenceKey));
  for (const [name, value] of Object.entries(saved || {})) {
    const control = preferencesForm.elements.namedItem(name);
    if (!Object.hasOwn(defaults, name)) continue;
    if (control.type === 'checkbox' && typeof value === 'boolean') settings[name] = value;
    if (control.type === 'color' && typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value))
      settings[name] = value;
    if (control.type === 'select-one' && [...control.options].some(option => option.value === value))
      settings[name] = value;
  }
} catch {}

function motionReduced() {
  return reduceMotion.matches || settings.reduceMotion;
}

function applyPreferences() {
  const root = document.documentElement;
  const { wallpaper, color, theme, accent, dockSize, autoHide } = settings;
  Object.assign(root.dataset, { wallpaper, theme, accent, dockSize });
  root.style.setProperty('--wall-color', color);
  root.toggleAttribute('data-motion-reduced', motionReduced());
  if (motionReduced() || !settings.bounce) {
    for (const animation of dock.getAnimations({ subtree: true })) {
      if (animation.id === 'dock-launch') animation.cancel();
    }
  }
  dock.toggleAttribute('data-auto-hide', autoHide);
  for (const [name, value] of Object.entries(settings)) {
    const control = preferencesForm.elements.namedItem(name);
    if (control.type === 'checkbox') control.checked = value;
    else if (control.value !== value) control.value = value;
  }
}
function savePreferences() {
  applyPreferences();
  try {
    localStorage.setItem(preferenceKey, JSON.stringify(settings));
  } catch {
    byId('preferences-status').textContent = 'Settings apply for this visit.';
  }
  document.dispatchEvent(new Event('preferenceschange'));
  if (motionReduced()) finishGenie?.();
}
preferencesForm.addEventListener('submit', event => event.preventDefault());
preferencesForm.addEventListener('input', ({ target }) => {
  if (!Object.hasOwn(defaults, target.name)) return;
  settings[target.name] = target.type === 'checkbox' ? target.checked : target.value;
  if (target.name === 'color') settings.wallpaper = 'solid';
  savePreferences();
});

function showPreferencesPane(name) {
  byId('preferences-home').hidden = Boolean(name);
  for (const pane of preferencesForm.querySelectorAll('fieldset')) {
    pane.hidden = pane.dataset.preferencesPane !== name;
    if (!pane.hidden) pane.querySelector('select, input').focus({ preventScroll: true });
  }
  if (!name) byId('preferences-home').querySelector('button').focus({ preventScroll: true });
}
function openPreferences() {
  if (preferences.hidden) bounce(preferencesIcon);
  preferences.hidden = false;
  applyWindowLayout(preferences);
  preferencesIcon.setAttribute('data-running', '');
  raise(preferences);
  showPreferencesPane();
  if (mobile.matches) preferences.scrollIntoView({ block: 'nearest' });
}
function closePreferences() {
  preferences.hidden = true;
  preferencesIcon.removeAttribute('data-running');
  preferencesIcon.focus();
}
preferences.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.defaultPrevented) closePreferences();
});

function bounce(item) {
  if (!settings.bounce || mobile.matches || motionReduced()) return;
  item.querySelector('.ico').animate?.(
    [{ translate: '0 0' }, { translate: '0 -15px' }, { translate: '0 0' }],
    { id: 'dock-launch', duration: 450, easing: 'ease-in-out' },
  );
}

function setupDock() {
  const items = [...dock.children];
  let layout, frame, pointer;

  // Measure the untransformed slots only when entering or resizing the Dock.
  function measure() {
    const bounds = dock.getBoundingClientRect();
    const slots = items.map(item => ({
      item, left: item.offsetLeft, width: item.offsetWidth,
    }));
    const radius = slots[0].width * 2.3;
    const strength = { off: 0, gentle: 0.28, standard: 0.5, strong: 0.68 };
    const spread = Math.min(radius * strength[settings.magnification], Math.max(0, bounds.left - 12));
    return { slots, radius, spread: motionReduced() ? 0 : spread, left: bounds.left + dock.clientLeft, width: bounds.width };
  }

  function magnify() {
    frame = null;
    const { slots, radius, spread, left, width } = layout;
    const first = slots[0];
    const last = slots[slots.length - 1];
    const local = pointer - left;
    const x = Math.max(
      first.left + first.width / 2,
      Math.min(local, last.left + last.width / 2),
    );

    // Map both edges through the same smooth curve. This keeps icons apart
    // and aligns each running indicator with the center of its enlarged icon.
    function shift(edge) {
      const distance = Math.max(-1, Math.min(1, (edge - x) / radius));
      return spread * Math.sin(distance * Math.PI / 2);
    }
    for (const { item, left, width } of slots) {
      const a = shift(left);
      const b = shift(left + width);
      item.style.transform = `translateX(${(a + b) / 2}px)`;
      if (item.tagName === 'I') continue;
      // Composited transitions can leave :hover on the previous icon until
      // the next pointer event. Use the same bounds for the floating label.
      item.toggleAttribute('data-pointed', local >= left + a && local <= left + width + b);
      item.style.setProperty('--scale', 1 + (b - a) / width);
      item.style.setProperty('--lift', (a - b) + 'px');
    }
    const a = shift(0), b = shift(width);
    dock.style.setProperty('--shelf', `translateX(${(a + b) / 2}px) scaleX(${1 + (b - a) / width})`);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = null;
    layout = null;
    dock.style.removeProperty('--shelf');
    for (const item of items) {
      item.removeAttribute('data-pointed');
      item.style.transform = '';
      item.style.removeProperty('--scale');
      item.style.removeProperty('--lift');
    }
  }

  dock.addEventListener('pointermove', event => {
    if (mobile.matches || event.pointerType === 'touch') return;
    layout ??= measure();
    pointer = event.clientX;
    frame ??= requestAnimationFrame(magnify);
  });
  dock.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) reset();
  });
  dock.addEventListener('pointerleave', reset);
  dock.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('resize', reset);
  document.addEventListener('preferenceschange', reset);
  reduceMotion.addEventListener('change', () => {
    applyPreferences();
    reset();
  });
}
applyPreferences();
setupDock();

let finishGenie = null;

const shell = byId('shell');
const terminalIcon = byId('terminal-icon');
let session;

const preview = byId('preview');
const previewIcon = byId('preview-icon');
const photo = byId('photo');
const picture = byId('picture');
const filmstrip = byId('filmstrip');
const screenshots = [
  { project: 'light-patterns', file: 'catalog', alt: 'Light Patterns catalog saved for offline use' },
  { project: 'light-patterns', file: 'migration', alt: 'Guide to migrating from Spotify to YouTube Music' },
  { project: 'toasteros', file: 'system', alt: 'ToasterOS shell showing Linux version, memory and mounted filesystems' },
  { project: 'toasteros', file: 'projects', alt: 'ToasterOS system information and portfolio project directory' },
];
let currentImage = 0;
let zoom = null;

function scalePhoto(value = zoom) {
  if (preview.hidden || !picture.complete || !picture.naturalWidth) return;
  zoom = value;
  const scale = zoom ?? Math.min(
    (photo.clientWidth - 24) / picture.naturalWidth,
    (photo.clientHeight - 24) / picture.naturalHeight,
  );
  picture.style.width = Math.round(picture.naturalWidth * scale) + 'px';
  picture.style.height = Math.round(picture.naturalHeight * scale) + 'px';
  preview.querySelector('[data-action="fitImage"]').setAttribute('aria-pressed', zoom === null);
  byId('preview-status').textContent =
    `${currentImage + 1} of ${screenshots.length} · ${picture.naturalWidth} × ${picture.naturalHeight} · ${Math.round(scale * 100)}%`;
}
function zoomPhoto(factor) {
  const scale = picture.width / picture.naturalWidth;
  scalePhoto(Math.max(0.1, Math.min(5, scale * factor)));
}
new ResizeObserver(() => scalePhoto()).observe(photo);
picture.onload = () => scalePhoto();
picture.onerror = () => { byId('preview-status').textContent = 'Screenshot unavailable'; };

function showImage(index) {
  currentImage = (index + screenshots.length) % screenshots.length;
  const shot = screenshots[currentImage];
  byId('preview-title').textContent = PROJECTS[shot.project].title + ' — ' + shot.file + '.png';
  byId('preview-status').textContent = 'Loading...';
  for (const button of filmstrip.children) button.removeAttribute('aria-current');
  filmstrip.children[currentImage].setAttribute('aria-current', 'true');
  zoom = null;
  picture.alt = shot.alt;
  if (!shot.src) {
    picture.removeAttribute('src');
    return;
  }
  picture.src = shot.src;
  photo.scrollTo(0, 0);
  scalePhoto();
}

// Inline each local PNG once at launch. The Genie's SVG cannot load external
// files, and re-encoding screenshots during minimize would stall the first frame.
async function loadScreenshot(shot, index, thumb) {
  const url = './assets/preview/' + shot.file + '.png';
  function display(src) {
    thumb.src = shot.src = src;
    if (currentImage === index) picture.src = src;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) throw Error('Screenshot unavailable');
    const reader = new FileReader();
    reader.onload = () => display(reader.result);
    reader.onerror = () => display(url);
    reader.readAsDataURL(await response.blob());
  } catch {
    // Local file previews may disallow fetch but still support image URLs.
    display(url);
  }
}

function openPreview(event) {
  finishGenie?.();
  const project = event.target.closest('button').dataset.gallery;
  if (dialog.open) dialog.close();
  if (preview.hidden) bounce(previewIcon);
  preview.hidden = false;
  applyWindowLayout(preview);
  previewIcon.setAttribute('data-running', '');
  raise(preview);
  // Defer screenshot requests until the first launch.
  if (!filmstrip.children.length) {
    screenshots.forEach((shot, index) => {
      const button = document.createElement('button');
      const thumb = new Image();
      thumb.alt = button.title = shot.alt;
      loadScreenshot(shot, index, thumb);
      button.append(thumb);
      button.onclick = () => showImage(index);
      filmstrip.append(button);
    });
  }
  if (project) showImage(screenshots.findIndex(shot => shot.project === project));
  else if (!picture.hasAttribute('src')) showImage(currentImage);
  if (preview.classList.contains('minimized')) animateWindow(preview, false, event.shiftKey);
  else photo.focus({ preventScroll: true });
  if (mobile.matches) preview.scrollIntoView({ block: 'nearest' });
}

preview.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const keys = { ArrowLeft: 'previousImage', ArrowRight: 'nextImage', '+': 'zoomIn',
    '=': 'zoomIn', '-': 'zoomOut', '0': 'fitImage', '1': 'actualSize', Escape: 'quitPreview' };
  if (Object.hasOwn(keys, event.key)) {
    event.preventDefault();
    actions[keys[event.key]]();
  }
});

const desktopWindows = [finder, paper, shell, preview, preferences];
const layoutKey = 'portfolio-window-layout';
const desktop = byId('mac');
const windowLayout = {};
let saveLayoutTimer;
let appliedPreviewSize = '';

try {
  const saved = JSON.parse(localStorage.getItem(layoutKey));
  for (const win of desktopWindows) {
    const entry = saved?.[win.id];
    if (!entry || typeof entry !== 'object') continue;
    const geometry = {};
    if (Number.isFinite(entry.left) && Number.isFinite(entry.top)) {
      geometry.left = entry.left;
      geometry.top = entry.top;
    }
    if (win === preview && Number.isFinite(entry.width) && Number.isFinite(entry.height) &&
        entry.width > 0 && entry.height > 0) {
      geometry.width = entry.width;
      geometry.height = entry.height;
    }
    windowLayout[win.id] = geometry;
  }
} catch {}

function saveWindowLayout() {
  clearTimeout(saveLayoutTimer);
  saveLayoutTimer = undefined;
  try {
    localStorage.setItem(layoutKey, JSON.stringify(windowLayout));
  } catch {}
}

function positionWindow(win, left, top) {
  const rightLimit = Math.max(0, desktop.clientWidth - win.offsetWidth);
  const bottomLimit = Math.max(30, dock.offsetTop - win.offsetHeight - 6);
  win.style.left = Math.max(0, Math.min(rightLimit, left)) + 'px';
  win.style.top = Math.max(30, Math.min(bottomLimit, top)) + 'px';
}

function previewSize() {
  return preview.style.width + '/' + preview.style.height;
}

function applyWindowLayout(win) {
  const normal = !mobile.matches && !win.classList.contains('large');
  const geometry = normal ? windowLayout[win.id] : undefined;
  if (win === preview) {
    win.style.width = geometry?.width ? geometry.width + 'px' : '';
    win.style.height = geometry?.height ? geometry.height + 'px' : '';
    appliedPreviewSize = previewSize();
  }
  win.style.left = win.style.top = '';
  if (geometry && !win.hidden) {
    positionWindow(win, geometry.left ?? win.offsetLeft, geometry.top ?? win.offsetTop);
  }
}

function applyDesktopLayout() {
  for (const win of desktopWindows) applyWindowLayout(win);
}

// The native resize handle changes inline dimensions. Record those changes
// separately from CSS constraints and dimensions applied by layout restoration.
new MutationObserver(() => {
  const size = previewSize();
  if (size === appliedPreviewSize || preview.hidden || mobile.matches ||
      preview.classList.contains('large')) return;
  const width = parseFloat(preview.style.width) || preview.offsetWidth;
  const height = parseFloat(preview.style.height) || preview.offsetHeight;
  const geometry = windowLayout[preview.id] ??= {};
  Object.assign(geometry, { width, height });
  appliedPreviewSize = size;
  clearTimeout(saveLayoutTimer);
  saveLayoutTimer = setTimeout(() => {
    saveWindowLayout();
    applyWindowLayout(preview);
  }, 150);
}).observe(preview, { attributes: true, attributeFilter: ['style'] });

window.addEventListener('pagehide', () => {
  if (saveLayoutTimer !== undefined) saveWindowLayout();
});

function resetPreview() {
  resetPosition(preview);
  preview.classList.remove('large');
  applyWindowLayout(preview);
}

function raise(win) {
  for (const other of [finder, paper, shell, preview, preferences]) {
    if (other !== win && other.style.zIndex === '4') other.style.zIndex = '3';
  }
  win.style.zIndex = '4';
}

function quitShell() {
  finishGenie?.();
  session?.abort();
  session = null;
  shell.hidden = true;
  shell.classList.remove('large', 'minimized');
  resetPosition(shell);
  byId('console').replaceChildren();
  terminalIcon.removeAttribute('data-running');
  terminalIcon.removeAttribute('data-minimized');
  terminalIcon.focus({ preventScroll: true });
}

async function openTerminal(event = {}) {
  finishGenie?.();
  raise(shell);
  if (session) {
    if (shell.classList.contains('minimized')) animateWindow(shell, false, event.shiftKey);
    else session.focus?.();
    return;
  }
  const current = new AbortController();
  session = current;
  bounce(terminalIcon);
  shell.hidden = false;
  applyWindowLayout(shell);
  terminalIcon.setAttribute('data-running', '');
  byId('shell-status').textContent = 'Starting Linux…';
  if (mobile.matches) window.scrollTo(0, 0);
  try {
    const { startTerminal } = await import('./terminal/start.js?v=toasteros-1');
    if (current.signal.aborted) return;
    current.focus = await startTerminal(current.signal, PROJECTS, quitShell);
  } catch (err) {
    if (!current.signal.aborted) {
      console.error(err);
      byId('shell-status').textContent = 'Boot failed. Close Terminal and retry.';
    }
  }
}

function setMinimized(win, value) {
  if (win !== finder) {
    win.classList.toggle('minimized', value);
    (win === preview ? previewIcon : terminalIcon).toggleAttribute('data-minimized', value);
    return;
  }
  finder.classList.toggle('minimized', value);
  dockFinder.toggleAttribute('data-minimized', value);
  dockFinder.setAttribute('aria-label', value ? 'Restore Finder' : 'Finder');
}

function revealFinder() {
  finishGenie?.();
  setMinimized(finder, false);
}

if ('requestIdleCallback' in window) requestIdleCallback(genie.warm);
else setTimeout(genie.warm, 200);
mobile.addEventListener('change', genie.warm);
reduceMotion.addEventListener('change', genie.warm);
document.addEventListener('preferenceschange', genie.warm);

function animateWindow(win, minimize, slow) {
  const icon = win === preview ? previewIcon : win === shell ? terminalIcon : dockFinder;
  const focusWindow = () => {
    if (win === shell) session?.focus?.();
    else (win === preview ? photo : grid).focus({ preventScroll: true });
  };
  finishGenie?.();
  if (minimize) icon.focus({ preventScroll: true });
  if (motionReduced() || mobile.matches) {
    setMinimized(win, minimize);
    if (!minimize) focusWindow();
    return;
  }

  const source = win.getBoundingClientRect();
  const dock = icon.getBoundingClientRect();
  const desktop = byId('mac').getBoundingClientRect();
  const durations = { fast: 300, standard: 560, slow: 1000 };
  const duration = slow ? 3600 : durations[settings.speed];
  const gpu = settings.effect === 'genie' ? genie.renderer : null;
  let frame, timer, animation;
  const finish = () => {
    if (finishGenie !== finish) return;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    animation?.cancel();
    if (gpu?.canvas.isConnected) gpu.release();
    setMinimized(win, minimize);
    finishGenie = null;
    if (!minimize && document.activeElement === icon) focusWindow();
  };
  finishGenie = finish;

  // An early click, blocked SVG capture or unavailable WebGL still gets a
  // compositor-only animation of the live window, without any DOM copies.
  function fallback() {
    if (finishGenie !== finish || animation) return;
    clearTimeout(timer);
    const dx = dock.left + dock.width / 2 - source.left - source.width / 2;
    const dy = dock.top + dock.height / 2 - source.top - source.height / 2;
    if (!win.animate) return finish();
    win.classList.remove('minimized');
    animation = win.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) scale(0.05)`, opacity: 0 },
    ], { duration, easing: 'ease-in-out', direction: minimize ? 'normal' : 'reverse' });
    animation.onfinish = finish;
  }

  if (!gpu) return fallback();
  timer = setTimeout(fallback, 100);
  try {
    const image = genie.snapshot(win, source);
    image.onerror = fallback;
    image.onload = () => {
      if (finishGenie !== finish || animation) return;
      clearTimeout(timer);
      try {
        gpu.prepare(image, source, dock, desktop);
      } catch {
        gpu.release();
        return fallback();
      }
      byId('mac').append(gpu.canvas);
      win.classList.add('minimized');
      const start = performance.now();
      function draw(now) {
        const progress = Math.max(0, (now - start) / duration);
        if (progress >= 1) return finish();
        gpu.draw(minimize ? progress : 1 - progress);
        frame = requestAnimationFrame(draw);
      }
      draw(start);
    };
  } catch {
    fallback();
  }
}

function resetDesktop() {
  for (const win of desktopWindows) delete windowLayout[win.id];
  saveWindowLayout();
  revealFinder();
  resetPreview();
  resetPosition(preferences);
  setMinimized(preview, false);
  finder.classList.remove('large', 'compact');
  shell.classList.remove('large');
  setMinimized(shell, false);
  resetPosition(shell);
  finder.hidden = paper.hidden = false;
  resetPosition(finder);
  resetPosition(paper);
}
function showAboutFinder(event) {
  const treeButton = byId('finder-holiday-tree');
  if (event && treeButton.contains(event.target)) treeButton.focus();
  showDialog('About Finder', `
    <div class="finder-winter">
      <div class="finder-winter-tree" aria-hidden="true"></div>
      <p class="finder-winter-credit">Special thanks to:<br>
        The Bryns<br>
        The Millers<br>
        The Troesters</p>
      <p class="finder-winter-credit">Merry Christmas and Happy New Year!</p>
      <canvas class="finder-winter-snow" aria-hidden="true" hidden></canvas>
    </div>
    <button type="button" class="aqua finder-snow-toggle" hidden>Hide snow</button>
  `);
  const scene = dialog.querySelector('.finder-winter');
  scene.querySelector('.finder-winter-tree').append(treeButton.querySelector('svg').cloneNode(true));
  startFinderSnow(scene, dialog.querySelector('.finder-snow-toggle'));
}

function startFinderSnow(scene, toggle) {
  const canvas = scene.querySelector('canvas');
  let context;
  try {
    context = canvas.getContext('2d');
  } catch {
    return;
  }
  if (!context) return;

  const credit = scene.querySelector('.finder-winter-credit');
  const listeners = new AbortController();
  const option = { signal: listeners.signal };
  const columnWidth = 5;
  let surfaces = [];
  let flakes = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousTime = null;
  let spawn = 0;
  let hiddenByReader = false;

  function reset() {
    surfaces = [];
    flakes = [];
    spawn = 0;
  }

  function makeSurface(start, end, top, cover) {
    const count = end - start;
    const paint = context.createLinearGradient(0, top - (cover ? 22 : 48), 0, top + cover);
    paint.addColorStop(0, '#f5fbff');
    paint.addColorStop(0.62, '#e3eff9');
    paint.addColorStop(1, cover ? '#c1d7eb' : '#a9bfd7');
    const limits = Float32Array.from({ length: count }, (_, i) => {
      const x = (i + 0.5) / count;
      const hills = Math.sin(x * 7 * Math.PI - 0.55) * 0.6
        + Math.sin(x * 17 * Math.PI + 0.35) * 0.22
        + Math.sin(x * 3 * Math.PI + 2) * 0.18;
      if (!cover) return 25 + 19 * hills + 6 * Math.sin(Math.PI * x);
      // Feather the piles at the ends of the line instead of painting the line box.
      return (13 + 10 * hills) * Math.min(1, x * 12, (1 - x) * 12);
    });
    return { start, top, cover, paint, limits, snow: new Float32Array(count) };
  }

  function measure() {
    width = scene.clientWidth;
    height = scene.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);

    const bounds = scene.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(credit);
    const lines = Array.from(range.getClientRects());
    const columns = Math.ceil(width / columnWidth);
    surfaces = lines.flatMap(line => {
      const start = Math.max(0, Math.floor((line.left - bounds.left - scene.clientLeft) / columnWidth));
      const end = Math.min(columns, Math.ceil((line.right - bounds.left - scene.clientLeft) / columnWidth));
      const top = line.top - bounds.top - scene.clientTop;
      return start < end ? [makeSurface(start, end, top, line.height)] : [];
    });
    surfaces.sort((a, b) => a.top - b.top);
    surfaces.push(makeSurface(0, columns, height, 0));
  }

  function land(flake, oldY) {
    const column = Math.floor(flake.x / columnWidth);
    for (const surface of surfaces) {
      // A line rectangle is wider than its lettering. Some flakes fall through to the floor.
      if (surface.cover && !flake.catchesOnCredit) continue;
      const index = column - surface.start;
      if (index < 0 || index >= surface.snow.length) continue;
      const edge = surface.top - surface.snow[index];
      if (oldY + flake.radius > edge + 4 || flake.y + flake.radius < edge) continue;
      for (let i = Math.max(0, index - 1); i <= Math.min(surface.snow.length - 1, index + 1); i++) {
        const amount = flake.radius * (i === index ? 1.2 : 0.45);
        surface.snow[i] = Math.min(surface.limits[i], surface.snow[i] + amount);
      }
      return true;
    }
    return false;
  }

  function paintDrift(surface) {
    const { snow, start, top, cover } = surface;
    const center = i => Math.min(width, (start + i + 0.5) * columnWidth);
    const crest = i => top - snow[i];
    const base = i => top + Math.min(cover, snow[i] * 0.82);
    const trace = (from, to, step, edge) => {
      for (let i = from; i !== to; i += step) {
        const next = i + step;
        context.quadraticCurveTo(center(i), edge(i), (center(i) + center(next)) / 2, (edge(i) + edge(next)) / 2);
      }
    };

    context.beginPath();
    for (let first = 0; first < snow.length; first++) {
      if (snow[first] < 0.2) continue;
      let last = first;
      while (last + 1 < snow.length && snow[last + 1] >= 0.2) last++;
      const left = (start + first) * columnWidth;
      const right = Math.min(width, (start + last + 1) * columnWidth);
      context.moveTo(left, top);
      trace(first, last, 1, crest);
      context.quadraticCurveTo(center(last), crest(last), right, top);
      if (cover) {
        trace(last, first, -1, base);
        context.quadraticCurveTo(center(first), base(first), left, top);
      }
      context.closePath();
      first = last;
    }
    context.fillStyle = surface.paint;
    context.fill();
  }

  function paint() {
    context.clearRect(0, 0, width, height);
    for (let i = surfaces.length - 1; i >= 0; i--) paintDrift(surfaces[i]);
    context.fillStyle = '#f5fbff';
    context.beginPath();
    for (const flake of flakes) {
      context.moveTo(flake.x + flake.radius, flake.y);
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    }
    context.fill();
  }

  function tick(now) {
    if (!surfaces.length) measure();
    const elapsed = previousTime === null ? 0 : Math.min((now - previousTime) / 1000, 0.05);
    previousTime = now;
    for (const { snow, cover } of surfaces) {
      const settle = elapsed * (cover ? 0.16 : 0.06);
      for (let i = 0; i < snow.length; i++) snow[i] = Math.max(0, snow[i] - settle);
    }
    spawn += elapsed * 22;
    while (spawn >= 1) {
      spawn--;
      if (flakes.length >= 72) continue;
      flakes.push({
        x: Math.random() * width, y: -4, radius: 1.2 + Math.random() * 1.6,
        speed: 52 + Math.random() * 44, drift: (Math.random() - 0.5) * 20,
        catchesOnCredit: Math.random() < 0.65,
      });
    }
    flakes = flakes.filter(flake => {
      const oldY = flake.y;
      flake.y += elapsed * flake.speed;
      flake.x += elapsed * (flake.drift + 7 * Math.sin(flake.y / 28));
      return flake.y < height + 4 && flake.x >= 0 && flake.x < width && !land(flake, oldY);
    });
    paint();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = null;
  }

  function sync() {
    const reduced = motionReduced();
    toggle.hidden = reduced;
    canvas.hidden = reduced || hiddenByReader;
    if (canvas.hidden) {
      stop();
      reset();
    } else if (document.hidden) {
      stop();
    } else if (!frame) {
      frame = requestAnimationFrame(tick);
    }
  }

  toggle.addEventListener('click', () => {
    hiddenByReader = !hiddenByReader;
    toggle.textContent = hiddenByReader ? 'Show snow' : 'Hide snow';
    sync();
  }, option);
  document.addEventListener('visibilitychange', sync, option);
  document.addEventListener('preferenceschange', sync, option);
  reduceMotion.addEventListener('change', sync, option);
  window.addEventListener('resize', reset, option);
  dialog.addEventListener('close', () => {
    stop();
    reset();
    canvas.hidden = true;
    listeners.abort();
  }, option);
  sync();
}

const actions = {
  preferences: openPreferences,
  closePreferences,
  showPreferences: () => showPreferencesPane(),
  preferencePane: event => showPreferencesPane(event.target.closest('button').dataset.pane),
  restorePreferences: () => {
    Object.assign(settings, defaults);
    byId('preferences-status').textContent = 'Defaults restored.';
    savePreferences();
  },
  preview: openPreview,
  previousImage: () => showImage(currentImage - 1),
  nextImage: () => showImage(currentImage + 1),
  zoomIn: () => zoomPhoto(1.25),
  zoomOut: () => zoomPhoto(0.8),
  actualSize: () => scalePhoto(1),
  fitImage: () => scalePhoto(null),
  quitPreview: () => {
    finishGenie?.();
    preview.hidden = true;
    setMinimized(preview, false);
    previewIcon.removeAttribute('data-running');
    previewIcon.focus();
  },
  minPreview: event => animateWindow(preview, true, event.shiftKey),
  zoomPreview: () => {
    resetPosition(preview);
    preview.classList.toggle('large');
    applyWindowLayout(preview);
    raise(preview);
  },
  terminal: openTerminal,
  quitShell,
  minShell: (event) => animateWindow(shell, true, event.shiftKey),
  zoomShell: () => {
    resetPosition(shell);
    raise(shell);
    shell.classList.toggle('large');
    applyWindowLayout(shell);
    session?.focus?.();
  },
  icons: () => setView(false),
  rows: () => setView(true),
  reset: resetDesktop,
  sticky: showPaper,
  hide: () => {
    paper.hidden = true;
  },
  close: () => {
    finder.hidden = true;
    document.querySelector('.dock a').focus();
  },
  minimize: (event) => animateWindow(finder, true, event.shiftKey),
  zoom: () => {
    resetPosition(finder);
    finder.classList.toggle('large');
    applyWindowLayout(finder);
    raise(finder);
  },
  toolbar: () => finder.classList.toggle('compact'),
  theme: () => {
    settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
    savePreferences();
  },
  aboutFinder: showAboutFinder,
  help: () =>
    showDialog(
      'Finder Help',
      '<p>Open a project for details, or search by name or technology. Choose Write-ups for research notes. Open Preview in the Dock to browse screenshots with the arrow keys. Use + and − to zoom, 0 to fit, and 1 for actual size.</p><p>Drag the title bars to move windows. Use Window → Arrange windows to reset them. The Finder icon in the Dock reopens Projects.</p>',
    ),
  trash: () => showDialog('Trash', '<p>The Trash is empty.</p>'),
  copy: async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      byId('status').textContent = 'URL copied';
    } catch {
      showDialog('Copy URL', '<input readonly aria-label="Portfolio URL">');
      const input = dialog.querySelector('input');
      input.value = location.href;
      input.select();
    }
  },
};
function closeMenus(except) {
  for (const menu of document.querySelectorAll('details[open]')) if (menu !== except) menu.open = false;
}
document.addEventListener('click', (event) => {
  const target = event.target.closest('a,button,summary');
  // Return focus to the visible menu label when a dialog closes.
  if (target?.matches('details [aria-haspopup="dialog"]')) {
    target.closest('details').querySelector('summary').focus();
  }
  closeMenus(target?.closest('summary')?.parentElement);
  if (!target) return;
  if (target === dockFinder && finder.classList.contains('minimized')) {
    event.preventDefault();
    animateWindow(finder, false, event.shiftKey);
    return;
  }
  if (target.matches('a[href^="#"]')) {
    event.preventDefault();
    const key = target.hash.slice(1);
    openFolder(key);
    history.replaceState(null, '', '#' + key);
    if (target.classList.contains('skip')) grid.focus();
  } else if (target.dataset.project) {
    if (!PROJECTS[target.dataset.project]) return;
    if (target.matches('a') && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey))
      return;
    showProject(target.dataset.project);
    // Keep the app link usable if the dialog fails to open.
    event.preventDefault();
  } else if (target.dataset.action) actions[target.dataset.action](event);
});
document.addEventListener('keydown', (e) => {
  if (shell.contains(e.target)) return;
  if (e.key === 'Escape' && !dialog.open) {
    document.querySelector('details[open] summary')?.focus();
    closeMenus();
  }
  if (e.target.closest('.side') && ['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
    const next = folders.indexOf(e.target) + (e.key === 'ArrowUp' ? -1 : 1);
    folders[
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? folders.length - 1
          : (next + folders.length) % folders.length
    ].focus();
  }
});
byId('back').onclick = () => {
  openFolder(trail[--cursor], false);
  history.replaceState(null, '', '#' + folder);
};
byId('forward').onclick = () => {
  openFolder(trail[++cursor], false);
  history.replaceState(null, '', '#' + folder);
};
search.oninput = updateGrid;

for (const win of desktopWindows) {
  const handle = win.querySelector('.title,.bar');
  win.addEventListener('pointerdown', (e) => {
    if (mobile.matches) return;
    raise(win);
    if (
      !handle.contains(e.target) ||
      e.target.closest('button') ||
      e.button !== 0 ||
      win.classList.contains('large')
    )
      return;
    const x = e.clientX - win.offsetLeft;
    const y = e.clientY - win.offsetTop;
    let moved = false;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (move) => {
      if (mobile.matches || move.pointerId !== e.pointerId) return;
      moved = true;
      positionWindow(win, move.clientX - x, move.clientY - y);
    };
    handle.onlostpointercapture = () => {
      handle.onpointermove = null;
      if (!moved || mobile.matches || win.classList.contains('large')) return;
      const geometry = windowLayout[win.id] ??= {};
      Object.assign(geometry, { left: win.offsetLeft, top: win.offsetTop });
      saveWindowLayout();
    };
  });
}
reduceMotion.addEventListener('change', () => finishGenie?.());
window.addEventListener('resize', () => {
  finishGenie?.();
  applyDesktopLayout();
});
function clock() {
  byId('clock').textContent = new Date().toLocaleString('en-US', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}
clock();
setInterval(clock, 30000);
setView(false);
openFolder(location.hash.slice(1) === 'about' ? 'projects' : location.hash.slice(1));
if (location.hash === '#about') showPaper();
applyDesktopLayout();

// Consume the article's launch request once so reloading returns to the desktop.
const launchURL = new URL(location.href);
if (launchURL.searchParams.get('terminal') === '1') {
  launchURL.searchParams.delete('terminal');
  history.replaceState(history.state, '', launchURL);
  openTerminal();
} else if (!location.hash) {
  showAboutFinder();
}
