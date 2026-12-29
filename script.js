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

  // Header scroll state & mobile nav
  const siteHeader = document.getElementById("site-header");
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

  // Scroll progress bar + subtle scroll parallax (Suksma image + About watermark)
  const progressBar = document.getElementById("scroll-progress");
  const suksmaImg = document.getElementById("suksma-img");
  const watermark = document.getElementById("watermark");
  let scrollTicking = false;

  function onScrollFrame() {
    const sy = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / max)).toFixed(4)})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", sy > 20);
    }
    if (!reducedMotion) {
      if (suksmaImg) {
        const rect = suksmaImg.parentElement.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const t = (rect.top - window.innerHeight / 2) / window.innerHeight;
          suksmaImg.style.setProperty("--py", `${(-t * 28).toFixed(1)}px`);
        }
      }
      if (watermark) {
        const rect = watermark.parentElement.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const t = (rect.top - window.innerHeight / 2) / window.innerHeight;
          watermark.style.setProperty("--wy", `${(t * 70).toFixed(1)}px`);
        }
      }
    }
    scrollTicking = false;
  }

  const scheduleScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  };
  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll, { passive: true });
  onScrollFrame();

  // Active nav indicator
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sections = navLinks.map((l) => document.getElementById(l.dataset.nav)).filter(Boolean);
    const navObs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;
        navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === hit.target.id));
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    sections.forEach((s) => navObs.observe(s));
  }

  // Scroll-triggered reveals
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-in"));
  } else {
    const revObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revObs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.05 },
    );
    revealItems.forEach((el) => revObs.observe(el));
    setTimeout(() => revealItems.forEach((el) => el.classList.add("is-in")), 1800);
  }

  // Spotlight + subtle 3D tilt + magnetic buttons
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
          el.style.setProperty("--rx", `${((0.5 - py) * 4.2).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${((px - 0.5) * 4.2).toFixed(2)}deg`);
        }
      });
      el.addEventListener("pointerleave", () => {
        if (el.classList.contains("tilt")) {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        }
      });
    });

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

  // =========================================================================
  // 3D HYDROGEN WAVEFUNCTION ORBITAL CLOUD (real spherical harmonics + radial)
  // =========================================================================
  const ORBITALS = {
    "2pz": {
      label: "2p<sub>z</sub> · n=2 ℓ=1 m=0",
      eq: "ψ ∝ r e⁻ʳ/² cosθ",
      rMax: 12,
      scale: 0.155,
      fn(r, ct, st, cp) {
        return r * Math.exp(-r / 2) * ct;
      },
      pMax: 0.58,
    },
    "3pz": {
      label: "3p<sub>z</sub> · n=3 ℓ=1 m=0",
      eq: "ψ ∝ (6−r) r e⁻ʳ/³ cosθ",
      rMax: 22,
      scale: 0.088,
      fn(r, ct) {
        return (6 - r) * r * Math.exp(-r / 3) * ct;
      },
      pMax: 2.35,
    },
    "3dz2": {
      label: "3d<sub>z²</sub> · n=3 ℓ=2 m=0",
      eq: "ψ ∝ r² e⁻ʳ/³ (3cos²θ−1)",
      rMax: 21,
      scale: 0.095,
      fn(r, ct) {
        return r * r * Math.exp(-r / 3) * (3 * ct * ct - 1);
      },
      pMax: 7.4,
    },
    "3dxz": {
      label: "3d<sub>xz</sub> · n=3 ℓ=2 m=±1",
      eq: "ψ ∝ r² e⁻ʳ/³ sinθ cosθ cosφ",
      rMax: 21,
      scale: 0.095,
      fn(r, ct, st, cp) {
        return r * r * Math.exp(-r / 3) * st * ct * cp;
      },
      pMax: 2.1,
    },
    "4fz3": {
      label: "4f<sub>z³</sub> · n=4 ℓ=3 m=0",
      eq: "ψ ∝ r³ e⁻ʳ/⁴ (5cos³θ−3cosθ)",
      rMax: 30,
      scale: 0.068,
      fn(r, ct) {
        return r * r * r * Math.exp(-r / 4) * (5 * ct * ct * ct - 3 * ct);
      },
      pMax: 92,
    },
    cookie: {
      label: "Cookie · 3D chocolate chip",
      eq: "ψ ≈ dough + dark choc + salt",
      custom: true,
    },
  };

  function sampleCookie(count) {
    // 4th slot codes particle type: +1 = golden dough, -2 = chocolate chip, +3 = flaky sea salt
    const pts = new Float32Array(count * 4);
    const R = 0.88;
    const T = 0.2;
    const chips = [
      [0.18, 0.22, 1], [-0.36, 0.14, 1], [0.46, -0.24, 1], [-0.14, -0.44, 1],
      [-0.56, -0.28, 1], [0.06, 0.56, 1], [0.54, 0.28, 1], [-0.28, 0.48, 1],
      [0.24, -0.18, -1], [-0.32, 0.22, -1], [0.42, 0.34, -1], [-0.08, -0.52, -1],
      [-0.48, -0.22, -1], [0.05, 0.36, -1], [0.52, -0.28, -1],
    ];
    const salts = [
      [0.02, -0.08], [-0.22, 0.3], [0.34, 0.08], [-0.46, 0.02],
      [0.28, -0.46], [-0.06, 0.46], [0.42, 0.48], [-0.24, -0.24],
    ];
    const saltCount = Math.floor(count * 0.035);
    const chipCount = Math.floor(count * 0.24);
    const doughCount = count - chipCount - saltCount;

    let idx = 0;
    const edgeR = (phi) => R * (1 + 0.045 * Math.sin(5 * phi) + 0.03 * Math.cos(7 * phi + 0.8));

    // Baked dough volume (slightly domed disc tilted gently for 3D legibility)
    for (let i = 0; i < doughCount; i++) {
      const phi = Math.random() * Math.PI * 2;
      const rad = Math.sqrt(Math.random()) * edgeR(phi);
      const dome = T * Math.sqrt(Math.max(0.08, 1 - Math.pow(rad / R, 2) * 0.72));
      const y = (Math.random() * 2 - 1) * dome;
      const bump = (Math.random() - 0.5) * 0.035;
      pts[idx++] = Math.cos(phi) * rad;
      pts[idx++] = y + bump;
      pts[idx++] = Math.sin(phi) * rad;
      pts[idx++] = 1;
    }

    // Embedded dark chocolate chunks on top and bottom faces
    for (let i = 0; i < chipCount; i++) {
      const chip = chips[i % chips.length];
      const cr = 0.085 + (i % 3) * 0.015;
      const a = Math.random() * Math.PI * 2;
      const dr = Math.sqrt(Math.random()) * cr;
      const cx = chip[0] + Math.cos(a) * dr;
      const cz = chip[1] + Math.sin(a) * dr;
      const rad = Math.hypot(cx, cz);
      const faceY = T * Math.sqrt(Math.max(0.1, 1 - Math.pow(rad / R, 2) * 0.72));
      const y = chip[2] * (faceY * 0.86 + Math.random() * 0.06);
      pts[idx++] = cx;
      pts[idx++] = y;
      pts[idx++] = cz;
      pts[idx++] = -2;
    }

    // Flaky sea salt glints on top surface
    for (let i = 0; i < saltCount; i++) {
      const s = salts[i % salts.length];
      const cx = s[0] + (Math.random() - 0.5) * 0.05;
      const cz = s[1] + (Math.random() - 0.5) * 0.05;
      const rad = Math.hypot(cx, cz);
      const faceY = T * Math.sqrt(Math.max(0.1, 1 - Math.pow(rad / R, 2) * 0.72));
      pts[idx++] = cx;
      pts[idx++] = faceY + 0.035;
      pts[idx++] = cz;
      pts[idx++] = 3;
    }

    return pts;
  }

  function sampleOrbital(key, count) {
    const spec = ORBITALS[key];
    if (spec.custom && key === "cookie") return sampleCookie(count);
    const pts = new Float32Array(count * 4); // x, y, z, phase(+1/-1)
    let filled = 0;
    let guard = 0;
    const maxTries = count * 120;

    // Estimate peak |psi|^2 * r^2 once via quick coarse search for tight rejection
    let peak = 0;
    for (let i = 0; i < 4000; i++) {
      const r = Math.random() * spec.rMax;
      const ct = Math.random() * 2 - 1;
      const st = Math.sqrt(Math.max(0, 1 - ct * ct));
      const cp = Math.cos(Math.random() * Math.PI * 2);
      const v = spec.fn(r, ct, st, cp);
      const p = v * v * r * r;
      if (p > peak) peak = p;
    }
    if (peak <= 0) peak = 1;

    while (filled < count && guard < maxTries) {
      guard += 1;
      const r = Math.random() * spec.rMax;
      const ct = Math.random() * 2 - 1;
      const st = Math.sqrt(Math.max(0, 1 - ct * ct));
      const phi = Math.random() * Math.PI * 2;
      const cp = Math.cos(phi);
      const v = spec.fn(r, ct, st, cp);
      const prob = (v * v * r * r) / peak;
      // Slight gamma lift (<1) reveals subtle radial/outer node shells cleanly
      if (Math.random() < Math.pow(Math.min(1, prob), 0.72)) {
        const s = r * spec.scale;
        const idx = filled * 4;
        // Map physics z-axis to canvas vertical axis (y)
        pts[idx] = s * st * cp;
        pts[idx + 1] = -s * ct;
        pts[idx + 2] = s * st * Math.sin(phi);
        pts[idx + 3] = v >= 0 ? 1 : -1;
        filled += 1;
      }
    }
    return pts;
  }

  const orbCanvas = document.getElementById("orbital-canvas");
  const heroSec = document.querySelector(".hero");
  const orbLabel = document.getElementById("orbital-label");
  const orbEq = document.getElementById("orbital-eq");
  const phaseLegend = document.getElementById("phase-legend");
  const orbBtns = Array.from(document.querySelectorAll(".orb-btn"));

  if (orbCanvas && heroSec) {
    const ctx = orbCanvas.getContext("2d");
    const COUNT = 3200;
    const cache = {};
    let currentKey = "3dz2";
    let cur = sampleOrbital(currentKey, COUNT);
    cache[currentKey] = cur;
    let from = cur.slice();
    let target = cur;
    let morph = 1;

    // Pre-generate crisp soft radial sprites (amber +ψ, blue -ψ) for fast 60fps draws
    function makeGlowSprite(r, g, b) {
      const c = document.createElement("canvas");
      c.width = 24;
      c.height = 24;
      const gctx = c.getContext("2d");
      const grad = gctx.createRadialGradient(12, 12, 0, 12, 12, 12);
      grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
      grad.addColorStop(0.28, `rgba(${r},${g},${b},0.65)`);
      grad.addColorStop(0.65, `rgba(${r},${g},${b},0.16)`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 24, 24);
      return c;
    }
    const spritePos = makeGlowSprite(242, 178, 84);
    const spriteNeg = makeGlowSprite(107, 172, 240);
    const spriteSalt = makeGlowSprite(255, 250, 242);
    const spriteChoc = makeGlowSprite(122, 66, 34);

    let width = 0;
    let height = 0;
    let rotY = 0.5;
    let rotX = 0.36;
    let velY = 0.0028;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = null;
    let inView = true;

    function resizeOrb() {
      const rect = heroSec.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      orbCanvas.width = Math.floor(width * dpr);
      orbCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function switchOrbital(key) {
      if (!ORBITALS[key] || key === currentKey) return;
      currentKey = key;
      if (!cache[key]) cache[key] = sampleOrbital(key, COUNT);
      from = cur.slice();
      target = cache[key];
      morph = reducedMotion ? 1 : 0;
      if (reducedMotion) cur = target.slice();
      if (orbLabel) orbLabel.innerHTML = ORBITALS[key].label;
      if (orbEq) orbEq.textContent = ORBITALS[key].eq;
      if (phaseLegend) {
        phaseLegend.innerHTML =
          key === "cookie"
            ? '<span><i class="swatch-pos"></i>dough</span><span><i class="swatch-choc"></i>choc</span><span><i class="swatch-salt"></i>salt</span><span class="hud-sep" aria-hidden="true">·</span><span class="hud-hint">drag to rotate</span>'
            : '<span><i class="swatch-pos"></i>+ψ</span><span><i class="swatch-neg"></i>−ψ</span><span class="hud-sep" aria-hidden="true">·</span><span class="hud-hint">drag to rotate</span>';
      }
      orbBtns.forEach((b) => {
        const active = b.dataset.orb === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (rafId === null && inView) rafId = requestAnimationFrame(renderOrb);
    }

    orbBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchOrbital(btn.dataset.orb));
    });

    orbCanvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = 0;
      velX = 0;
      orbCanvas.setPointerCapture(e.pointerId);
    });
    orbCanvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.0055;
      velX = dy * 0.0055;
      rotY += velY;
      rotX = Math.max(-1.25, Math.min(1.25, rotX + velX));
    });
    const endDrag = () => {
      dragging = false;
    };
    orbCanvas.addEventListener("pointerup", endDrag);
    orbCanvas.addEventListener("pointercancel", endDrag);

    function renderOrb() {
      ctx.clearRect(0, 0, width, height);

      if (morph < 1) {
        morph = Math.min(1, morph + 0.032);
        const e = 1 - Math.pow(1 - morph, 3);
        for (let i = 0; i < COUNT * 4; i += 4) {
          cur[i] = from[i] + (target[i] - from[i]) * e;
          cur[i + 1] = from[i + 1] + (target[i + 1] - from[i + 1]) * e;
          cur[i + 2] = from[i + 2] + (target[i + 2] - from[i + 2]) * e;
          cur[i + 3] = e > 0.45 ? target[i + 3] : from[i + 3];
        }
      }

      if (!dragging && !reducedMotion) {
        rotY += velY + 0.0022;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
        velY *= 0.94;
        velX *= 0.92;
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Anchor orbital right-of-center on wide desktops, centered lower on mobile
      const cx = width >= 900 ? width * 0.7 : width * 0.52;
      const cy = width >= 900 ? height * 0.47 : height * 0.44;
      const scale = Math.min(width, height) * (width >= 900 ? 0.43 : 0.42);
      const fov = 3.2;

      ctx.globalCompositeOperation = "lighter";

      // Subtle reference nucleus + faint equatorial axis ring (skip ring in cookie mode)
      if (currentKey !== "cookie") {
        ctx.save();
        ctx.strokeStyle = "rgba(242, 239, 233, 0.07)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, scale * 0.72, scale * 0.72 * Math.abs(sinX) + 4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const chocQueue = [];
      for (let i = 0; i < COUNT; i++) {
        const idx = i * 4;
        const x0 = cur[idx];
        const y0 = cur[idx + 1];
        const z0 = cur[idx + 2];
        const phase = cur[idx + 3];

        // Rotate Y then X
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const depth = fov / (fov + z2 + 1.6);
        if (depth <= 0.1) continue;

        const sx = cx + x1 * scale * depth;
        const sy = cy + y2 * scale * depth;
        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

        if (phase === -2) {
          chocQueue.push(sx, sy, depth);
          continue;
        }

        const size = phase === 3 ? 4.8 + depth * 5.2 : 4.2 + depth * 5.2;
        const alpha =
          phase === 3
            ? Math.min(0.95, Math.max(0.25, depth))
            : Math.min(0.88, Math.max(0.08, (depth - 0.36) * 1.18));
        ctx.globalAlpha = alpha;
        const spr = phase === 3 ? spriteSalt : phase >= 0 ? spritePos : spriteNeg;
        ctx.drawImage(spr, sx - size / 2, sy - size / 2, size, size);
      }

      // Render chocolate chunks in source-over so they read rich and dark over golden dough
      if (chocQueue.length > 0) {
        ctx.globalCompositeOperation = "source-over";
        for (let i = 0; i < chocQueue.length; i += 3) {
          const sx = chocQueue[i];
          const sy = chocQueue[i + 1];
          const depth = chocQueue[i + 2];
          const size = 5 + depth * 6;
          ctx.globalAlpha = Math.min(0.92, Math.max(0.25, (depth - 0.3) * 1.2));
          ctx.fillStyle = "#26130A";
          ctx.beginPath();
          ctx.arc(sx, sy, size * 0.34, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.28;
          ctx.drawImage(spriteChoc, sx - size * 0.55, sy - size * 0.55, size * 1.1, size * 1.1);
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (inView && !document.hidden && (!reducedMotion || morph < 1)) {
        rafId = requestAnimationFrame(renderOrb);
      } else {
        rafId = null;
      }
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          if (inView && !reducedMotion && rafId === null) {
            rafId = requestAnimationFrame(renderOrb);
          }
        },
        { threshold: 0.02 },
      );
      obs.observe(heroSec);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && inView && !reducedMotion && rafId === null) {
        rafId = requestAnimationFrame(renderOrb);
      }
    });

    window.addEventListener("resize", () => {
      resizeOrb();
      if (rafId === null) renderOrb();
    });
    resizeOrb();
    renderOrb();
  }

  // =========================================================================
  // LIVE INTERACTIVE DEMOS: PaperGrain, CipherShred, CommsLink
  // =========================================================================

  // 1) PaperGrain live texture & intensity slider
  const paperLayer = document.getElementById("paper-layer");
  const grainRange = document.getElementById("grain-range");
  const texBtns = Array.from(document.querySelectorAll("[data-texture]"));
  if (paperLayer) {
    texBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.texture;
        paperLayer.className = `live-texture-layer swatch-${mode}`;
        texBtns.forEach((b) => b.classList.toggle("is-on", b === btn));
      });
    });
    if (grainRange) {
      grainRange.addEventListener("input", () => {
        paperLayer.style.opacity = String(Number(grainRange.value) / 100);
      });
    }
  }

  // 2) CipherShred interactive DoD 3-pass hex overwrite matrix
  const hexMatrix = document.getElementById("hex-matrix");
  const shredBtn = document.getElementById("shred-run");
  const shredStatus = document.getElementById("shred-status");
  if (hexMatrix && shredBtn && shredStatus) {
    const CELL_COUNT = 24;
    const hexByte = () =>
      Math.floor(Math.random() * 256)
        .toString(16)
        .padStart(2, "0")
        .toUpperCase();
    const cells = [];
    for (let i = 0; i < CELL_COUNT; i++) {
      const span = document.createElement("span");
      span.className = "hex-cell";
      span.textContent = hexByte();
      hexMatrix.appendChild(span);
      cells.push(span);
    }

    let running = false;
    function runPass() {
      if (running) return;
      running = true;
      shredBtn.disabled = true;
      const stages = [
        { label: "pass 1/3: 0x00", cls: "is-zero", gen: () => "00" },
        { label: "pass 2/3: 0xFF", cls: "is-ff", gen: () => "FF" },
        { label: "pass 3/3: rand", cls: "is-rand", gen: hexByte },
      ];
      let s = 0;
      let idx = 0;
      shredStatus.textContent = stages[0].label;

      const tick = () => {
        const st = stages[s];
        const cell = cells[idx];
        cell.className = `hex-cell ${st.cls}`;
        cell.textContent = st.gen();
        idx += 1;
        if (idx >= CELL_COUNT) {
          idx = 0;
          s += 1;
          if (s >= stages.length) {
            shredStatus.textContent = "done: scrubbed";
            running = false;
            shredBtn.disabled = false;
            shredBtn.textContent = "Run again";
            return;
          }
          shredStatus.textContent = stages[s].label;
        }
        setTimeout(tick, 28);
      };
      tick();
    }
    shredBtn.addEventListener("click", runPass);
  }

  // 3) CommsLink REAL browser Web Crypto AES-GCM-256 live encryption
  const cryptoInput = document.getElementById("crypto-input");
  const cryptoOut = document.getElementById("crypto-out");
  const cryptoMode = document.getElementById("crypto-mode");
  if (cryptoInput && cryptoOut) {
    let aesKey = null;
    const toHex = (buf) =>
      Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");

    async function initCrypto() {
      if (!window.crypto || !window.crypto.subtle) {
        if (cryptoMode) cryptoMode.textContent = "unavailable";
        cryptoOut.textContent = "Web Crypto requires HTTPS or localhost.";
        return;
      }
      try {
        aesKey = await window.crypto.subtle.generateKey(
          { name: "AES-GCM", length: 256 },
          false,
          ["encrypt"],
        );
        await encryptNow();
      } catch {
        cryptoOut.textContent = "Could not initialize AES-GCM in this browser.";
      }
    }

    async function encryptNow() {
      if (!aesKey) return;
      const text = cryptoInput.value || "";
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const data = new TextEncoder().encode(text);
      const cipher = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, aesKey, data);
      const hex = toHex(cipher);
      cryptoOut.textContent = `iv:${toHex(iv).slice(0, 12)} · ct:${hex.slice(0, 56)}${hex.length > 56 ? "…" : ""}`;
    }

    cryptoInput.addEventListener("input", encryptNow);
    initCrypto();
  }

  // =========================================================================
  // Filter tabs (sliding pill) + Search
  // =========================================================================
  const tabsWrap = document.getElementById("filter-tabs");
  const tabPill = document.getElementById("tab-pill");
  const tabs = Array.from(document.querySelectorAll(".tab"));
  const searchInput = document.getElementById("project-search");
  const featuredCards = Array.from(document.querySelectorAll("#featured-grid .project-card"));
  const moreItems = Array.from(document.querySelectorAll("#more-list .archive-row"));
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
    movePill(tabs.find((t) => t.classList.contains("is-active")));
  });
  requestAnimationFrame(() => movePill(tabs.find((t) => t.classList.contains("is-active"))));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => movePill(tabs.find((t) => t.classList.contains("is-active"))));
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

  // Native <dialog> notes modal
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
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  // Copy email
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

  // Cookie crumb physics easter egg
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
    for (let i = 0; i < 24; i++) {
      const pal = palettes[Math.floor(Math.random() * palettes.length)];
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const speed = 2.2 + Math.random() * 4.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.26,
        pts: makePolygon(2 + Math.random() * 3.6, 5),
        fill: pal.fill,
        shade: pal.shade,
        life: 0,
        maxLife: 62 + Math.random() * 34,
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

  const brandCookie = document.getElementById("brand-cookie");
  if (brandCookie) {
    brandCookie.addEventListener("click", (event) => {
      const rect = brandCookie.getBoundingClientRect();
      dropCrumbs(event.clientX || rect.left + rect.width / 2, event.clientY || rect.bottom);
    });
  }

  // Progressive bites on footer cookie SVG
  const biteEls = [
    document.getElementById("bite-1"),
    document.getElementById("bite-2"),
    document.getElementById("bite-3"),
  ];
  function updateBites(n) {
    const stage = n % 4;
    const radii = [5.4, 5.2, 5.8];
    biteEls.forEach((el, i) => {
      if (el) el.setAttribute("r", i < stage ? String(radii[i]) : "0");
    });
  }
  updateBites(cookies);

  function popPlusOne(x, y) {
    if (reducedMotion) return;
    const el = document.createElement("span");
    el.className = "plus-one-crumb";
    el.textContent = "+1";
    el.style.left = `${x}px`;
    el.style.top = `${y - 8}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  if (cookieBtn) {
    cookieBtn.addEventListener("click", (event) => {
      cookies += 1;
      if (cookieCountEl) cookieCountEl.textContent = String(cookies);
      updateBites(cookies);
      cookieBtn.classList.remove("is-chomp");
      void cookieBtn.offsetWidth;
      cookieBtn.classList.add("is-chomp");
      try {
        localStorage.setItem(COOKIE_KEY, String(cookies));
      } catch {
        // ignore storage errors
      }
      if (cookieMsgEl) {
        cookieMsgEl.textContent =
          cookies === 1
            ? "warm."
            : cookies === 5
              ? "5 cookies."
              : cookies === 10
                ? "jar's running low."
                : cookies >= 25
                  ? "okay go study."
                  : "";
      }
      const rect = cookieBtn.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top;
      popPlusOne(x, y);
      dropCrumbs(x, y);
    });
  }

  // Live GitHub API refresh
  function formatMonthYear(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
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
        if (starsEl) starsEl.textContent = String(totalStars);
      }
    })
    .catch(() => {
      // Offline or rate-limited; static values stay in place.
    });
})();
