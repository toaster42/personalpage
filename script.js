(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const PROJECTS = {
    '0g-factory': {
      title: '0G Factory',
      subtitle: 'Human-Gated Software Production House Plugin',
      category: 'Agent Skill Plugin',
      categoryClass: 'badge-plugins',
      visibility: 'Public · Active',
      visibilityClass: 'is-public',
      description:
        'A plugin for Antigravity and Android Studio containing an automated, stack-agnostic, human-gated Software Production House with a built-in Capture → Synthesize → Promote (Kaizen) continuous-improvement loop.',
      highlights: [
        'Gate 1 (Spec & Plan) and Gate 2 (Release Packet) checkpoints enforced with rules and lifecycle hooks.',
        'Autonomous Architect → Builder → Reviewer → QA orchestration across parallel worktrees or sequential single-agent mode.',
        'Stack-agnostic project detection with bounded remediation loops and verified completion receipts.',
        'Kaizen continuous-improvement loop capturing high-signal lessons into human-gated promotion proposals.'
      ],
      tags: ['Python', 'PowerShell', 'SKILL.md', 'Antigravity', 'Android Studio', 'Kaizen'],
      links: [
        { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/0g-factory', primary: true },
        { label: 'Live Project Page ↗', href: 'https://toaster42.github.io/0g-factory/', primary: false }
      ]
    },
    labassistant: {
      title: 'LabAssistant',
      subtitle: 'Modular Digital Lab Notebook Plugin',
      category: 'Agent Skill Plugin',
      categoryClass: 'badge-plugins',
      visibility: 'Private Repo · Active',
      visibilityClass: 'is-private',
      description:
        'A modular digital lab notebook plugin for software, ML, and data-science R&D repositories. Backed by a zero-dependency Python 3.10+ stdlib helper engine (labkit.py) and compatible with any agent supporting SKILL.md.',
      highlights: [
        'Six focused skills: lab-init, lab-log, lab-audit, lab-query, lab-report, and lab-monograph.',
        'Append-only LN-NNNN experiment entries with git/version metadata, secret redaction, and large-artifact pointers.',
        'Deterministic integrity checks for hash chains/signatures, git-drift, output-drift, freshness, and secret hygiene.',
        'Transforms fact-locked Canonical Research Dossiers into academic LaTeX/BibTeX papers, briefs, or memos without metric drift.'
      ],
      tags: ['Python 3.10+', 'Stdlib', 'SKILL.md', 'Antigravity', 'LaTeX', 'Reproducibility'],
      note: 'Source repository is currently private.'
    },
    cinchrt: {
      title: 'CinchRT',
      subtitle: 'On-Device Agentic Mobile Coding Harness',
      category: 'Android App',
      categoryClass: 'badge-android',
      visibility: 'Public · Active Dev',
      visibilityClass: 'is-public',
      description:
        'Brings full agentic software development to mobile devices around a local-first architecture powered by LiteRT. Inspect repositories, plan changes, apply diffs, and run tests directly from a phone or foldable.',
      highlights: [
        'Local .litertlm model runtime integration with Termux execution and SAF model import/export.',
        'Multi-step agent loop with inline diff previews, HITL approval gates, collapsible thinking traces, and tool timelines.',
        'Connectivity-aware web search and URL retrieval tools with SSRF and DNS-pinning protections.',
        'MCP client support (Termux stdio + Streamable HTTP/SSE) plus custom user-defined tool definitions.'
      ],
      tags: ['Kotlin', 'Android', 'LiteRT', 'Termux', 'MCP', 'Foldables'],
      links: [
        { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/CinchRT', primary: true }
      ]
    },
    glidepad: {
      title: 'GlidePad',
      subtitle: 'Ultra-Low-Latency Wireless Trackpad & Macro Deck',
      category: 'Android App',
      categoryClass: 'badge-android',
      visibility: 'Public · Active',
      visibilityClass: 'is-public',
      description:
        'Transforms an Android phone, tablet, or Chromebook into a precision wireless trackpad, keyboard, and macro deck for Windows, macOS, Linux, and ChromeOS hosts.',
      highlights: [
        'Kinematic multi-touch engine using Flash & Hogan minimum-jerk trajectory modeling and natural tremor smoothing.',
        'Dual connectivity: sub-5ms local Wi-Fi UDP streaming (:8089) and native driverless Bluetooth HID pairing.',
        'Full virtual keyboard with latching sticky modifier keys (Ctrl, Alt, Shift, Win), media controls, and custom macros.',
        'Cross-platform Python PC receiver plus resizable freeform ChromeOS window support.'
      ],
      tags: ['Kotlin', 'Python', 'UDP', 'Bluetooth HID', 'ChromeOS', 'Android'],
      links: [
        { label: 'View on GitHub ↗', href: 'https://github.com/toaster42/GlidePad', primary: true }
      ]
    },
    flashalignrt: {
      title: 'FlashAlignRT',
      subtitle: 'TFLite Graph-Patching Ablation Pipeline',
      category: 'AI/ML Research',
      categoryClass: 'badge-research',
      visibility: 'Private Repo · Research',
      visibilityClass: 'is-private',
      description:
        'Reproducible refusal-direction ablation pipeline for Gemma 4 E4B .litertlm containers via TensorFlow Lite graph patching—preserving graph signatures for mobile and LiteRT compatibility.',
      highlights: [
        'Orthogonalized direction extraction over a matched evaluation dataset with strict disjoint derive, val, and test splits.',
        'Compact .fabdiff / .fapatch.gz diff format keeping the original model bundle untouched and verifiable.',
        'Probe-based fast KL screening and single-bundle in-place dose retuning without full model rebuilds.',
        'Bounded 2-/3-layer Pareto sweeps scored on judge metrics, first-token KL, verbosity drift, and capability checks.'
      ],
      tags: ['Python', 'LiteRT', 'TFLite', 'FlatBuffers', 'Gemma 4', 'Interpretability'],
      note: 'Research repository is currently private.'
    },
    dorky: {
      title: 'Dorky',
      subtitle: 'Dory 2.0 4B Vulkan Port & Eval Suite',
      category: 'AI/ML Research',
      categoryClass: 'badge-research',
      visibility: 'Private Repo · Research',
      visibilityClass: 'is-private',
      description:
        'Runs, optimizes, and evaluates the Dory 2.0 4B looped transformer across desktop iGPU and mobile Vulkan targets—from custom kernel fusions to on-device benchmarking and quantization evaluation.',
      highlights: [
        'Dory 2.0 4B Vulkan iGPU port with custom Gated DeltaNet and loop-conditioning fusions.',
        'Android Pixel Fold Vulkan adb build and on-device benchmark logged as LN-0010.',
        'Automated eval-quant.ps1 quantization evaluation suite logged as LN-0011.'
      ],
      tags: ['Vulkan', 'Dory 2.0', 'Gated DeltaNet', 'Android', 'Pixel Fold', 'Quant Eval'],
      links: [{ label: 'Read the Dorky write-up', href: './notes/dorky.html', primary: true }],
      note: 'Research repository is currently private.'
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  function updateThemeMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#0b0f17');
    }
  }

  updateThemeMeta(root.getAttribute('data-theme') || 'dark');

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    updateThemeMeta(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (e) {}
  });

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Header scroll state & Scroll progress rail
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  let scrollTicking = false;

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);
      if (progressBar) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
      }
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Rotating Hero Subtitle
     ------------------------------------------------------------------------ */
  const words = Array.from(document.querySelectorAll('.rotator-word'));
  if (words.length > 1 && !reducedMotion) {
    let idx = 0;
    setInterval(() => {
      const current = words[idx];
      const nextIdx = (idx + 1) % words.length;
      const next = words[nextIdx];

      current.classList.remove('is-active');
      current.classList.add('is-exiting');
      next.classList.remove('is-exiting');
      next.classList.add('is-active');

      setTimeout(() => current.classList.remove('is-exiting'), 500);
      idx = nextIdx;
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Copy GitHub URL + Toast
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  document.getElementById('copyProfileBtn')?.addEventListener('click', async () => {
    const url = 'https://github.com/toaster42';
    try {
      await navigator.clipboard.writeText(url);
      showToast('Copied github.com/toaster42');
    } catch (err) {
      showToast('GitHub: https://github.com/toaster42');
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    reveals.forEach((el, i) => {
      if (el.classList.contains('project-card')) {
        el.style.transitionDelay = `${(i % 3) * 55}ms`;
      }
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Category Filter with Sliding Pill Indicator
     ------------------------------------------------------------------------ */
  const filterBar = document.getElementById('filterBar');
  const filterPill = document.getElementById('filterPill');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.project-card'));

  function positionPill(btn) {
    if (!filterPill || !filterBar || !btn) return;
    if (window.innerWidth <= 760) {
      filterPill.style.opacity = '0';
      return;
    }
    filterPill.style.opacity = '1';
    filterPill.style.width = `${btn.offsetWidth}px`;
    filterPill.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  function applyFilter(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.remove('is-filtering-in');
      if (match) {
        card.classList.remove('is-hidden', 'reveal');
        card.classList.add('is-visible');
        card.style.animationDelay = `${shown * 45}ms`;
        card.style.transitionDelay = '0ms';
        void card.offsetWidth;
        if (!reducedMotion) {
          card.classList.add('is-filtering-in');
        }
        shown++;
      } else {
        card.classList.add('is-hidden');
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      positionPill(btn);
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  filterBar?.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    const current = filterBtns.indexOf(document.activeElement);
    if (current < 0) return;
    e.preventDefault();
    let next = current;
    if (e.key === 'ArrowRight') next = (current + 1) % filterBtns.length;
    if (e.key === 'ArrowLeft') next = (current - 1 + filterBtns.length) % filterBtns.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = filterBtns.length - 1;
    filterBtns[next].focus();
    filterBtns[next].click();
  });

  // Initial pill position after fonts/layout settle
  requestAnimationFrame(() => positionPill(document.querySelector('.filter-btn.is-active')));
  window.addEventListener('resize', () => {
    positionPill(document.querySelector('.filter-btn.is-active'));
  });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => positionPill(document.querySelector('.filter-btn.is-active')));
  }

  /* ------------------------------------------------------------------------
     Card Spotlight + Subtle 3D Tilt (desktop fine pointer only)
     ------------------------------------------------------------------------ */
  if (finePointer && !reducedMotion) {
    cards.forEach((card) => {
      let raf = null;
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          const px = (x / rect.width - 0.5) * 2;
          const py = (y / rect.height - 0.5) * 2;
          card.style.transform = `perspective(900px) rotateX(${(-py * 2.8).toFixed(2)}deg) rotateY(${(px * 2.8).toFixed(2)}deg) translateY(-3px)`;
        });
      });
      card.addEventListener('pointerleave', () => {
        if (raf) cancelAnimationFrame(raf);
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Detail Modal (<dialog>)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalCategory = document.getElementById('modalCategory');
  const modalVisibility = document.getElementById('modalVisibility');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalActions = document.getElementById('modalActions');
  let lastTrigger = null;

  function openProject(id, triggerEl) {
    const data = PROJECTS[id];
    if (!data || !modal) return;

    lastTrigger = triggerEl || document.activeElement;
    modalCategory.textContent = data.category;
    modalCategory.className = `card-cat-badge ${data.categoryClass}`;
    modalVisibility.textContent = data.visibility;
    modalVisibility.className = `visibility-badge ${data.visibilityClass}`;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalDesc.textContent = data.description;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modalActions.innerHTML = '';
    if (data.links && data.links.length) {
      data.links.forEach((link) => {
        const a = document.createElement('a');
        a.href = link.href;
        if (a.origin !== location.origin) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.className = link.primary ? 'btn btn-primary' : 'btn btn-ghost';
        a.textContent = link.label;
        modalActions.appendChild(a);
      });
    }
    if (data.note) {
      const note = document.createElement('span');
      note.className = 'modal-note';
      note.textContent = data.note;
      modalActions.appendChild(note);
    }

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  cards.forEach((card) => {
    const cue = card.querySelector('.card-detail-cue');
    const title = card.querySelector('.card-title')?.textContent?.trim();
    if (cue && title) cue.setAttribute('aria-label', `View details for ${title}`);

    card.addEventListener('click', (e) => {
      if (e.target.closest('a, [data-stop-card]')) return;
      const detailBtn = e.target.closest('.card-detail-cue');
      if (e.target.closest('button') && !detailBtn) return;
      openProject(card.dataset.projectId, detailBtn || cue || card);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  modal?.addEventListener('close', () => {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.hasAttribute('open') && typeof modal.showModal !== 'function') {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     Calm Interactive Hero Constellation Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('heroCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const heroSection = canvas.closest('.hero');
    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;
    let inView = true;
    const pointer = { x: -9999, y: -9999 };

    function getColors() {
      const styles = getComputedStyle(root);
      return {
        node: styles.getPropertyValue('--canvas-rgb').trim() || '148, 163, 208',
        accent: styles.getPropertyValue('--canvas-accent').trim() || '56, 189, 248'
      };
    }

    function initNodes() {
      const count = Math.min(46, Math.max(20, Math.round((width * height) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.4 + 1.1
      }));
    }

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
      if (reducedMotion) drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const { node, accent } = getColors();
      const maxDist = 135;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -10) a.x = width + 10;
          if (a.x > width + 10) a.x = -10;
          if (a.y < -10) a.y = height + 10;
          if (a.y > height + 10) a.y = -10;
        }

        // Node-to-node links
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.strokeStyle = `rgba(${node}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle link toward cursor
        if (finePointer) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < 165) {
            const alpha = (1 - pd / 165) * 0.28;
            ctx.strokeStyle = `rgba(${accent}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${node}, 0.34)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (!inView || document.hidden || reducedMotion) {
        rafId = null;
        return;
      }
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!rafId && !reducedMotion && inView && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    start();

    window.addEventListener('resize', resize);
    heroSection?.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    heroSection?.addEventListener('pointerleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
    document.addEventListener('visibilitychange', start);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          start();
        },
        { threshold: 0 }
      ).observe(heroSection);
    }
  }
})();
