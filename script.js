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
      { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/ToasterOS' },
      { label: 'Downloads and sources ↗', href: 'https://github.com/toaster42/ToasterOS/releases/tag/v1.0.0' },
    ],
  },
  flashalignrt: {
    title: 'FlashAlignRT',
    subtitle: 'TFLite Graph-Patching Ablation Pipeline',
    category: 'AI/ML Research',
    visibility: 'Private Repo · Research',
    description:
      'Reproducible refusal-direction ablation pipeline for Gemma 4 E4B .litertlm containers via TensorFlow Lite graph patching—preserving graph signatures for mobile and LiteRT compatibility.',
    highlights: [
      'Orthogonalized direction extraction over a matched evaluation dataset with strict disjoint derive, val, and test splits.',
      'Compact .fabdiff / .fapatch.gz diff format keeping the original model bundle untouched and verifiable.',
      'Probe-based fast KL screening and single-bundle in-place dose retuning without full model rebuilds.',
      'Bounded 2-/3-layer Pareto sweeps scored on judge metrics, first-token KL, verbosity drift, and capability checks.',
    ],
    tags: ['Python', 'LiteRT', 'TFLite', 'FlatBuffers', 'Gemma 4', 'Interpretability'],
    note: 'Research repository is currently private.',
  },
  dorky: {
    title: 'Dorky',
    subtitle: 'Dory 2.0 4B Vulkan Port & Eval Suite',
    category: 'AI/ML Research',
    visibility: 'Private Repo · Research',
    description:
      'Runs, optimizes, and evaluates the Dory 2.0 4B looped transformer across desktop iGPU and mobile Vulkan targets—from custom kernel fusions to on-device benchmarking and quantization evaluation.',
    highlights: [
      'Dory 2.0 4B Vulkan iGPU port with custom Gated DeltaNet and loop-conditioning fusions.',
      'Android Pixel Fold Vulkan adb build and on-device benchmark logged as LN-0010.',
      'Automated eval-quant.ps1 quantization evaluation suite logged as LN-0011.',
    ],
    tags: ['Vulkan', 'Dory 2.0', 'Gated DeltaNet', 'Android', 'Pixel Fold', 'Quant Eval'],
    links: [{ label: 'Read the Dorky write-up', href: './notes/dorky.html' }],
    note: 'Research repository is currently private.',
  },
};

const byId = (id) => document.getElementById(id);
const finder = byId('finder');
const paper = byId('about');
const grid = byId('projects');
const search = byId('search');
const dialog = document.querySelector('dialog');
const folders = [...document.querySelectorAll('.side a')];
const items = [...grid.querySelectorAll('[data-project]')];
const mobile = matchMedia('(max-width: 740px)');
let folder = 'projects';
let trail = [];
let cursor = -1;

function updateGrid() {
  const query = search.value.trim().toLowerCase();
  const notes = folder === 'write-ups' && !query;
  byId('write-ups').hidden = !notes;
  let count = notes ? 1 : 0;
  for (const item of items) {
    const project = PROJECTS[item.dataset.project];
    const text = project
      ? [project.title, project.subtitle, project.category, ...project.tags].join(' ')
      : item.textContent;
    item.hidden = query
      ? !text.toLowerCase().includes(query)
      : folder !== 'projects' && item.dataset.group !== folder;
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
  finder.hidden = false;
  if (session) raise(finder);
  revealFinder();
  search.value = '';
  updateGrid();
  if (mobile.matches && record && cursor > 0) finder.scrollIntoView({ block: 'nearest' });
}
function showPaper() {
  paper.hidden = false;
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
  // Only static project data goes into this template.
  showDialog(
    p.title,
    `<strong>${p.subtitle}</strong><p>${p.category} · ${p.visibility}</p>
 <p>${p.description}</p><ul>${p.highlights.map((h) => '<li>' + h + '</li>').join('')}</ul>
 <p>${p.tags.join(' · ')}</p>
 ${(p.links || []).map((link) => '<a class="aqua" href="' + link.href + '">' + link.label + '</a>').join(' ')}
 ${p.note ? '<p>' + p.note + '</p>' : ''}`,
  );
}
function setView(list) {
  grid.classList.toggle('list', list);
  for (const button of document.querySelectorAll('.tools [data-action]')) {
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
let finishGenie = null;

const shell = byId('shell');
const terminalIcon = byId('terminal-icon');
let session;

function raise(win) {
  for (const other of [finder, paper, shell]) {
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

async function openTerminal(event) {
  finishGenie?.();
  raise(shell);
  if (session) {
    if (shell.classList.contains('minimized')) animateWindow(shell, false, event.shiftKey);
    else session.focus?.();
    return;
  }
  const current = new AbortController();
  session = current;
  shell.hidden = false;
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
  if (win === shell) {
    shell.classList.toggle('minimized', value);
    terminalIcon.toggleAttribute('data-minimized', value);
    return;
  }
  finder.classList.toggle('minimized', value);
  dockFinder.toggleAttribute('data-minimized', value);
  dockFinder.title = value ? 'Restore Finder' : 'Finder';
  dockFinder.setAttribute('aria-label', dockFinder.title);
}

function revealFinder() {
  finishGenie?.();
  setMinimized(finder, false);
}

// Project each horizontal band onto a trapezoid. Adjacent bands share an edge,
// so text and icons bend with the window as its bottom narrows into the Dock.
function bendStrip(strip, top, bottom, height) {
  const ratio = top.scale / bottom.scale;
  const dx = (bottom.x * ratio - top.x) / height;
  const dy = (bottom.y * ratio - top.y) / height;
  strip.style.transform = `matrix3d(
    ${top.scale},0,0,0, ${dx},${dy},0,${(ratio - 1) / height},
    0,0,1,0, ${top.x},${top.y},0,1)`;
}

function animateWindow(win, minimize, slow) {
  const icon = win === shell ? terminalIcon : dockFinder;
  const focusWindow = () => (win === shell ? session?.focus?.() : grid.focus({ preventScroll: true }));
  finishGenie?.();
  if (minimize) icon.focus({ preventScroll: true });
  if (reduceMotion.matches || mobile.matches) {
    setMinimized(win, minimize);
    if (!minimize) focusWindow();
    return;
  }

  const source = win.getBoundingClientRect();
  const dock = icon.getBoundingClientRect();
  const desktop = byId('mac').getBoundingClientRect();
  const count = 32;
  const height = source.height / count;
  const layer = document.createElement('div');
  layer.className = 'genie';
  layer.inert = true;
  layer.setAttribute('aria-hidden', 'true');
  const copy = win.cloneNode(true);
  copy.classList.remove('minimized');
  copy.removeAttribute('id');
  copy.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
  copy.querySelector('.grain')?.remove();
  copy.style.cssText = `height:${source.height}px`;
  // xterm's accessibility tree and input field aren't part of the visual snapshot.
  copy.querySelectorAll('.xterm-accessibility, .xterm-helpers').forEach((node) => node.remove());
  const strips = Array.from({ length: count }, (_, index) => {
    const strip = document.createElement('div');
    strip.className = 'genie-strip';
    strip.style.width = source.width + 'px';
    strip.style.height = height + 1 + 'px';
    const slice = copy.cloneNode(true);
    slice.style.top = -index * height + 'px';
    strip.append(slice);
    layer.append(strip);
    return strip;
  });
  byId('mac').append(layer);
  const scroll = grid.scrollTop;
  if (win === finder) {
    for (const strip of strips) strip.querySelector('.grid').scrollTop = scroll;
  }
  win.classList.add('minimized');
  let frame;
  finishGenie = () => {
    cancelAnimationFrame(frame);
    layer.remove();
    setMinimized(win, minimize);
    finishGenie = null;
    if (!minimize && document.activeElement === icon) focusWindow();
  };

  // Shift invokes Steve mode. Restore traverses exactly the same curve in reverse.
  const duration = slow ? 3600 : 560;
  const start = performance.now();
  function draw(now) {
    const progress = Math.max(0, (now - start) / duration);
    if (progress >= 1) return finishGenie();
    const t = minimize ? progress : 1 - progress;
    const target = dock.top + dock.height / 2;
    const y = source.top + (target - source.top) * t ** 3;
    const reach = Math.min(1, 2 * t);
    const end = source.bottom + (target - source.bottom) * reach ** 2 * (3 - 2 * reach);
    function edge(u) {
      const phase = Math.min(1, Math.max(0, 2 * t + u - 1));
      const bend = phase * phase * (3 - 2 * phase);
      return {
        x: source.left - desktop.left + (dock.left - source.left) * bend,
        y: y - desktop.top + u * (end - y),
        scale: 1 + (dock.width / source.width - 1) * bend,
      };
    }
    let top = edge(0);
    strips.forEach((strip, index) => {
      const bottom = edge((index + 1) / count);
      bendStrip(strip, top, bottom, height);
      top = bottom;
    });
    frame = requestAnimationFrame(draw);
  }
  draw(start);
}

function resetDesktop() {
  revealFinder();
  finder.classList.remove('large', 'compact');
  shell.classList.remove('large');
  setMinimized(shell, false);
  resetPosition(shell);
  finder.hidden = paper.hidden = false;
  resetPosition(finder);
  resetPosition(paper);
}
function theme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
try {
  theme(localStorage.getItem('portfolio-theme') === 'dark');
} catch {}
const actions = {
  terminal: openTerminal,
  quitShell,
  minShell: (event) => animateWindow(shell, true, event.shiftKey),
  zoomShell: () => {
    resetPosition(shell);
    raise(shell);
    shell.classList.toggle('large');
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
    raise(finder);
  },
  toolbar: () => finder.classList.toggle('compact'),
  theme: () => {
    theme(document.documentElement.dataset.theme !== 'dark');
    try {
      localStorage.setItem('portfolio-theme', document.documentElement.dataset.theme);
    } catch {}
  },
  aboutFinder: () => showDialog('About Finder', '<p>Made with love and gratitude in California</p>'),
  help: () =>
    showDialog(
      'Finder Help',
      '<p>Open a project for details, or search by name or technology. Choose Write-ups for research notes.</p><p>Drag the title bars to move windows. Use Window → Arrange windows to reset them. The Finder icon in the Dock reopens Projects.</p>',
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

for (const win of [finder, paper, shell]) {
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
    const x = e.clientX - win.offsetLeft,
      y = e.clientY - win.offsetTop;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (move) => {
      win.style.left = Math.max(0, Math.min(innerWidth - win.offsetWidth, move.clientX - x)) + 'px';
      win.style.top =
        Math.max(30, Math.min(byId('mac').clientHeight - win.offsetHeight - 76, move.clientY - y)) +
        'px';
    };
    handle.onlostpointercapture = () => {
      handle.onpointermove = null;
    };
  });
}
mobile.addEventListener('change', resetDesktop);
reduceMotion.addEventListener('change', () => finishGenie?.());
window.addEventListener('resize', () => {
  finishGenie?.();
  resetPosition(shell);
  resetPosition(finder);
  resetPosition(paper);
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
