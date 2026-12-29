(() => {
  const EMAIL = "rudranshku@gmail.com";
  const COOKIE_KEY = "cookiefilled_cookies";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PROJECT_DETAILS = {
    suksma: {
      meta: "TypeScript · PySCF · qc-iodata · MCP",
      title: "Sūkṣma",
      desc: "Browser quantum chemistry workbench backed by PySCF 2.9.0 (libcint / libxc), qc-iodata 1.0.1 Molden round-trip checks, PubChem 3D coordinate lookup, and a read-only MCP HTTP endpoint.",
      notes: [
        "Runs HF, B3LYP, PBE, and PBE0 calculations.",
        "Basis sets from sto-3g and 3-21g through 6-31g*, def2-svp, def2-tzvp, and cc-pvdz.",
        "Checks Molden round-trip output with qc-iodata and exposes a read-only MCP HTTP endpoint.",
        "Submitted to the Open Agentic Web Challenge (results pending).",
      ],
      links: [
        { label: "View repo", href: "https://github.com/CookieFilled/Suksma", primary: true },
        { label: "Live site", href: "https://suksma-alpha.vercel.app", primary: false },
      ],
    },
    papergrain: {
      meta: "Rust · Win32 API · MIT",
      title: "PaperGrain",
      desc: "Native Rust and Win32 layered-window tool that puts a subtle, click-through paper grain overlay on Windows 10/11 displays.",
      notes: [
        "Installer is under 1 MB and starts in under 0.5 seconds.",
        "Uses roughly 12-18 MB RAM at 1080p and ~40 MB at 4K.",
        "Four presets: fine grain, coarse craft, notebook lines, and aged parchment.",
        "No WebView2, .NET, or VC++ redistributable needed.",
      ],
      links: [
        { label: "View repo", href: "https://github.com/CookieFilled/papergrain", primary: true },
      ],
    },
    ciphershred: {
      meta: "Python · DoD 5220.22-M · Gutmann",
      title: "CipherShred",
      desc: "Python tool for overwriting files and directories before unlinking, with background threading so the UI stays responsive.",
      notes: [
        "Implements DoD 5220.22-M and 35-pass Gutmann overwrite schedules.",
        "Runs overwrite work on background threads.",
        "Scrubs filenames and metadata before removing entries.",
      ],
      links: [
        { label: "View repo", href: "https://github.com/CookieFilled/CipherShred", primary: true },
      ],
    },
    commslink: {
      meta: "JavaScript · Web Crypto API · Firebase",
      title: "CommsLink",
      desc: "Real-time chat room with image sharing where messages are encrypted in the browser with Web Crypto AES-GCM.",
      notes: [
        "Client-side AES-GCM encryption via window.crypto.subtle.",
        "Room sync backed by Firebase, hosted on Vercel.",
      ],
      links: [
        { label: "View repo", href: "https://github.com/CookieFilled/commslink", primary: true },
        { label: "Live site", href: "https://commslink.vercel.app", primary: false },
      ],
    },
  };

  const REPO_KEYS = {
    iodata: "iodata",
    uproot: "uproot",
    suksma: "suksma",
    papergrain: "papergrain",
    ciphershred: "ciphershred",
    commslink: "commslink",
    "deepseek-qwen35-local-workspace": "local-workspace",
    "qwen-deepseek-agenticworkspace-colab": "colab-studio",
    zenlock: "zenlock",
  };

  // Mobile nav
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll progress bar
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();
  }

  // Active nav link indicator
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.nav))
      .filter(Boolean);
    const navObserver = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === hit.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Scroll-triggered reveals
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.06 },
    );
    revealItems.forEach((el) => revealObs.observe(el));
    setTimeout(() => {
      revealItems.forEach((el) => el.classList.add("is-in"));
    }, 1800);
  }

  // Spotlight + subtle 3D tilt on cards
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".spotlight").forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / Math.max(1, rect.width);
        const py = (event.clientY - rect.top) / Math.max(1, rect.height);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        if (el.classList.contains("tilt")) {
          const rx = (0.5 - py) * 4.5;
          const ry = (px - 0.5) * 4.5;
          el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
          el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        }
      });
      el.addEventListener("pointerleave", () => {
        if (el.classList.contains("tilt")) {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        }
      });
    });

    // Subtle magnetic pull on buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // Interactive hero particle / orbital field
  const heroBand = document.querySelector(".hero-band");
  const heroCanvas = document.getElementById("hero-canvas");
  if (heroCanvas && heroBand) {
    const ctx = heroCanvas.getContext("2d");
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let nodes = [];
    let rafHero = null;
    let inView = true;

    function initNodes() {
      const count = Math.min(72, Math.max(32, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: 1.2 + Math.random() * 1.9,
        amber: Math.random() > 0.32,
      }));
    }

    function resizeHero() {
      const rect = heroBand.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    }

    function drawHero() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 190 && dist > 1) {
              const pull = (1 - dist / 190) * 0.015;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          n.vx *= 0.992;
          n.vy *= 0.992;
          const speed = Math.hypot(n.vx, n.vy);
          if (speed < 0.14) {
            n.vx *= 1.03;
            n.vy *= 1.03;
          } else if (speed > 1.1) {
            n.vx = (n.vx / speed) * 1.1;
            n.vy = (n.vy / speed) * 1.1;
          }
        }
      }

      // Dynamic bond lines between nearby nodes
      const maxLink = 135;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLink) {
            const alpha = (1 - dist / maxLink) * 0.16;
            ctx.strokeStyle = `rgba(226, 164, 85, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Cursor coupling lines
      if (pointer.active && !reducedMotion) {
        for (const n of nodes) {
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * 0.34;
            ctx.strokeStyle = `rgba(240, 185, 107, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = n.amber
          ? "rgba(226, 164, 85, 0.58)"
          : "rgba(247, 240, 230, 0.42)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loopHero() {
      drawHero();
      if (inView && !document.hidden && !reducedMotion) {
        rafHero = requestAnimationFrame(loopHero);
      } else {
        rafHero = null;
      }
    }

    heroBand.addEventListener("pointermove", (event) => {
      const rect = heroBand.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      heroBand.style.setProperty("--gx", `${((pointer.x / rect.width) * 100).toFixed(1)}%`);
      heroBand.style.setProperty("--gy", `${((pointer.y / rect.height) * 100).toFixed(1)}%`);
    });
    heroBand.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView && !reducedMotion && rafHero === null) {
            rafHero = requestAnimationFrame(loopHero);
          }
        },
        { threshold: 0.02 },
      );
      obs.observe(heroBand);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && inView && !reducedMotion && rafHero === null) {
        rafHero = requestAnimationFrame(loopHero);
      }
    });

    window.addEventListener("resize", resizeHero);
    resizeHero();
    drawHero();
    if (!reducedMotion) rafHero = requestAnimationFrame(loopHero);
  }

  // CommsLink ciphertext shimmer
  const cipherEl = document.getElementById("cipher-text");
  if (cipherEl && !reducedMotion) {
    const hex = "0123456789abcdef";
    const scramble = () => {
      const seg = () =>
        Array.from({ length: 4 }, () => hex[Math.floor(Math.random() * 16)]).join("");
      cipherEl.textContent = `${seg()} · ${seg()} · ${seg()}`;
    };
    let fastTimer = null;
    const commsCard = cipherEl.closest(".project-card");
    setInterval(scramble, 2400);
    if (commsCard) {
      commsCard.addEventListener("pointerenter", () => {
        if (!fastTimer) fastTimer = setInterval(scramble, 120);
      });
      commsCard.addEventListener("pointerleave", () => {
        if (fastTimer) {
          clearInterval(fastTimer);
          fastTimer = null;
        }
      });
    }
  }

  // Sliding pill filter tabs + search
  const tabsWrap = document.getElementById("filter-tabs");
  const tabPill = document.getElementById("tab-pill");
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const searchInput = document.getElementById("project-search");
  const featuredCards = Array.from(document.querySelectorAll("#featured-grid .project-card"));
  const moreItems = Array.from(document.querySelectorAll("#more-list .compact-item"));
  const moreWrap = document.getElementById("more-wrap");
  const emptyState = document.getElementById("empty-state");
  const resetFilter = document.getElementById("reset-filter");
  let currentFilter = "all";

  function movePill(activeTab) {
    if (!tabPill || !tabsWrap || !activeTab) return;
    const wrapRect = tabsWrap.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const x = tabRect.left - wrapRect.left - tabsWrap.clientLeft - 4;
    const y = tabRect.top - wrapRect.top - tabsWrap.clientTop - 4;
    tabPill.style.width = `${tabRect.width}px`;
    tabPill.style.height = `${tabRect.height}px`;
    tabPill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function applyFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    featuredCards.forEach((card) => {
      const cat = card.dataset.category || "";
      const hay = (card.dataset.search || "") + " " + card.textContent.toLowerCase();
      const show = (currentFilter === "all" || cat === currentFilter) && (!query || hay.includes(query));
      card.hidden = !show;
      if (show) {
        card.classList.add("is-in");
        visibleCount += 1;
      }
    });

    let visibleMore = 0;
    moreItems.forEach((item) => {
      const cat = item.dataset.category || "";
      const hay = (item.dataset.search || "") + " " + item.textContent.toLowerCase();
      const show = (currentFilter === "all" || cat === currentFilter) && (!query || hay.includes(query));
      item.hidden = !show;
      if (show) {
        visibleMore += 1;
        visibleCount += 1;
      }
    });

    if (moreWrap) moreWrap.hidden = visibleMore === 0;
    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter || "all";
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      movePill(tab);
      applyFilters();
    });
  });

  window.addEventListener("resize", () => {
    const active = tabs.find((t) => t.classList.contains("is-active"));
    movePill(active);
  });
  requestAnimationFrame(() => {
    movePill(tabs.find((t) => t.classList.contains("is-active")));
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      movePill(tabs.find((t) => t.classList.contains("is-active")));
    });
  }

  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (resetFilter) {
    resetFilter.addEventListener("click", () => {
      currentFilter = "all";
      if (searchInput) searchInput.value = "";
      tabs.forEach((t) => {
        const active = t.dataset.filter === "all";
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      movePill(tabs[0]);
      applyFilters();
    });
  }

  // Project notes modal (native <dialog>)
  const dialog = document.getElementById("project-dialog");
  const dialogMeta = document.getElementById("dialog-meta");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogDesc = document.getElementById("dialog-desc");
  const dialogNotes = document.getElementById("dialog-notes");
  const dialogActions = document.getElementById("dialog-actions");
  const dialogClose = document.getElementById("dialog-close");

  function openProject(id) {
    const info = PROJECT_DETAILS[id];
    if (!info || !dialog) return;

    dialogMeta.textContent = info.meta;
    dialogTitle.textContent = info.title;
    dialogDesc.textContent = info.desc;

    dialogNotes.replaceChildren();
    info.notes.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      dialogNotes.appendChild(li);
    });

    dialogActions.replaceChildren();
    info.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.className = link.primary ? "btn btn-primary" : "btn btn-secondary";
      a.textContent = link.label;
      dialogActions.appendChild(a);
    });

    dialog.showModal();
  }

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.open));
  });

  if (dialogClose && dialog) {
    dialogClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  // Copy email button
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      let ok = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(EMAIL);
          ok = true;
        } catch {
          ok = false;
        }
      }
      if (!ok) {
        try {
          const ta = document.createElement("textarea");
          ta.value = EMAIL;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch {
          ok = false;
        }
      }
      copyBtn.textContent = ok ? "Copied" : "Copy failed";
      setTimeout(() => {
        copyBtn.textContent = "Copy email";
      }, 1800);
    });
  }

  // CookieFilled crumb burst easter egg
  const cookieBtn = document.getElementById("cookie-btn");
  const cookieCountEl = document.getElementById("cookie-count");
  const cookieMsgEl = document.getElementById("cookie-msg");
  let cookies = 0;
  try {
    const saved = Number(localStorage.getItem(COOKIE_KEY));
    if (Number.isFinite(saved) && saved > 0) cookies = Math.floor(saved);
  } catch {
    cookies = 0;
  }
  if (cookieCountEl) cookieCountEl.textContent = String(cookies);

  let crumbCanvas = null;
  let particles = [];
  let rafCrumbs = null;

  function makePolygon(radius, sides) {
    return Array.from({ length: sides }, (_, i) => {
      const a = (Math.PI * 2 * i) / sides + (Math.random() - 0.5) * 0.35;
      const r = radius * (0.7 + Math.random() * 0.55);
      return { x: Math.cos(a) * r, y: Math.sin(a) * r };
    });
  }

  function dropCrumbs(x, y) {
    if (reducedMotion) return;
    if (!crumbCanvas) {
      crumbCanvas = document.createElement("canvas");
      crumbCanvas.className = "crumb-canvas";
      crumbCanvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(crumbCanvas);
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    crumbCanvas.width = Math.floor(window.innerWidth * dpr);
    crumbCanvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = crumbCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palettes = [
      { fill: "#c88e52", shade: "#7c4c22" },
      { fill: "#b5793e", shade: "#683d1b" },
      { fill: "#3b2013", shade: "#1b0e08" },
      { fill: "#f2e7db", shade: "#b8a898" },
    ];

    for (let i = 0; i < 22; i++) {
      const pal = palettes[Math.floor(Math.random() * palettes.length)];
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const speed = 2 + Math.random() * 4.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        pts: makePolygon(2 + Math.random() * 3.5, 5),
        fill: pal.fill,
        shade: pal.shade,
        life: 0,
        maxLife: 60 + Math.random() * 35,
      });
    }

    function step() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);
      particles = particles.filter((p) => p.life < p.maxLife);
      for (const p of particles) {
        p.life += 1;
        p.vy += 0.26;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > vh - 8) {
          p.y = vh - 8;
          p.vy *= -0.28;
          p.vx *= 0.65;
        }
        const ratio = p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = ratio < 0.7 ? 1 : Math.max(0, (1 - ratio) / 0.3);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.moveTo(p.pts[0].x, p.pts[0].y);
        for (let i = 1; i < p.pts.length; i++) ctx.lineTo(p.pts[i].x, p.pts[i].y);
        ctx.closePath();
        ctx.fillStyle = p.fill;
        ctx.fill();
        ctx.strokeStyle = p.shade;
        ctx.lineWidth = 0.75;
        ctx.stroke();
        ctx.restore();
      }
      if (particles.length > 0) {
        rafCrumbs = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        rafCrumbs = null;
      }
    }
    if (rafCrumbs === null) rafCrumbs = requestAnimationFrame(step);
  }

  if (cookieBtn) {
    cookieBtn.addEventListener("click", (event) => {
      cookies += 1;
      if (cookieCountEl) cookieCountEl.textContent = String(cookies);
      try {
        localStorage.setItem(COOKIE_KEY, String(cookies));
      } catch {
        // ignore storage errors
      }
      if (cookieMsgEl) {
        cookieMsgEl.textContent =
          cookies === 1 ? "1 taken." : cookies >= 10 ? "Okay, that's plenty." : "";
      }
      const rect = cookieBtn.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top;
      dropCrumbs(x, y);
    });
  }

  // Refresh public repo stats from GitHub when reachable
  function formatMonthYear(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  Promise.all([
    fetch("https://api.github.com/users/CookieFilled"),
    fetch("https://api.github.com/users/CookieFilled/repos?per_page=100"),
  ])
    .then(async ([profileRes, reposRes]) => {
      if (profileRes.ok) {
        const profile = await profileRes.json();
        const reposEl = document.getElementById("stat-repos");
        if (reposEl && typeof profile.public_repos === "number") {
          reposEl.textContent = String(profile.public_repos);
        }
      }
      if (reposRes.ok) {
        const repos = await reposRes.json();
        let totalStars = 0;
        for (const repo of repos) {
          if (!repo.fork && typeof repo.stargazers_count === "number") {
            totalStars += repo.stargazers_count;
          }
          const key = REPO_KEYS[(repo.name || "").toLowerCase()];
          if (!key) continue;
          const dateStr = formatMonthYear(repo.pushed_at);
          if (dateStr) {
            document.querySelectorAll(`[data-repo-date="${key}"]`).forEach((el) => {
              el.textContent = dateStr;
            });
          }
          if (typeof repo.stargazers_count === "number") {
            document.querySelectorAll(`[data-repo-stars="${key}"]`).forEach((el) => {
              if (repo.stargazers_count > 0) {
                el.textContent = `${repo.stargazers_count} ★`;
                el.hidden = false;
              } else {
                el.hidden = true;
              }
            });
          }
        }
        const starsEl = document.getElementById("stat-stars");
        if (starsEl) {
          starsEl.textContent = String(totalStars);
        }
      }
    })
    .catch(() => {
      // Offline or rate-limited; static values stay in place.
    });
})();
