(() => {
  const EMAIL = "rudranshku@gmail.com";
  const COOKIE_KEY = "cookiefilled_cookies";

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

  // Map GitHub repo names (lowercase) to data-repo-* keys in index.html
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

  // Project filter + search
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const searchInput = document.getElementById("project-search");
  const featuredCards = Array.from(document.querySelectorAll("#featured-grid .project-card"));
  const moreItems = Array.from(document.querySelectorAll("#more-list .compact-item"));
  const moreWrap = document.getElementById("more-wrap");
  const emptyState = document.getElementById("empty-state");
  const resetFilter = document.getElementById("reset-filter");
  let currentFilter = "all";

  function applyFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    featuredCards.forEach((card) => {
      const cat = card.dataset.category || "";
      const hay = (card.dataset.search || "") + " " + card.textContent.toLowerCase();
      const show = (currentFilter === "all" || cat === currentFilter) && (!query || hay.includes(query));
      card.hidden = !show;
      if (show) visibleCount += 1;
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
      applyFilters();
    });
  });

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

  // Subtle CookieFilled counter in the footer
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
  let rafId = null;

  function dropCrumbs(x, y) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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

    const colors = ["#c88e52", "#a86f38", "#3d2214", "#f0e6da"];
    for (let i = 0; i < 14; i++) {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 4.5,
        vy: -1.8 - Math.random() * 2.8,
        size: 2 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: 45 + Math.random() * 25,
      });
    }

    function step() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life < p.maxLife);
      for (const p of particles) {
        p.life += 1;
        p.vy += 0.22;
        p.x += p.vx;
        p.y += p.vy;
        ctx.globalAlpha = 1 - p.life / p.maxLife;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
      if (particles.length > 0) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    }
    if (rafId === null) rafId = requestAnimationFrame(step);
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
