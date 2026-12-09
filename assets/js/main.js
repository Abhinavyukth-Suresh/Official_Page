(() => {
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, low, high) => Math.max(low, Math.min(high, v));

  /* ---- Research Dossier Data ---- */
  const STUDIES = [
    {
      index: "STUDY 01",
      domain: "QUANTUM MANY-BODY · SUPERCONDUCTIVITY",
      title: "Emergent Unconventional Superconductivity from Strongly Correlated Band Insulators",
      subtitle: "Superconductivity in the Ionic Hubbard Model at half filling",
      finding: "By systematically comparing competing pairing channels, we identified a d_xy pairing symmetry that is energetically lower than the previously proposed d-wave ground state.",
      paragraphs: [
        "This project investigates unconventional superconductivity emerging from strongly correlated band insulators described by the ionic Hubbard model at half filling, where staggered on-site potentials compete with Hubbard Coulomb repulsion.",
        "Previous theoretical studies of the ionic Hubbard model predicted a superconducting phase with standard d_{x²−y²} pairing symmetry. By systematically evaluating and comparing the ground-state energies of competing pairing channels, we identified a d_xy pairing state that is energetically more favourable.",
        "This work is currently ongoing in our group as we benchmark these findings against existing variational and numerical literature."
      ],
      interactiveType: "hubbard"
    },
    {
      index: "STUDY 02",
      domain: "QUANTUM MANY-BODY · GUTZWILLER RMFT",
      title: "Study of Metal–Superconductor Bilayer using Renormalized Mean-Field Theory",
      subtitle: "A study of superconducting properties of infinite-layer Nickelates",
      finding: "Bilayer RMFT captures coexisting and competing layer-selective pairing channels governed by doping, on-site energy, and interlayer coupling t_⊥.",
      paragraphs: [
        "We investigate superconductivity in a bilayer system within the framework of Renormalized Mean-Field Theory (RMFT), motivated by the multi-orbital nature of infinite-layer nickelates. Unlike cuprates, where superconductivity is predominantly described by a single d_{x²−y²} band, nickelates exhibit a two-band electronic structure involving both a correlated d_{x²−y²} orbital and a more delocalized interstitial (IS) orbital crossing the Fermi level.",
        "To capture this physics cleanly, we model the system as a bilayer with a correlated t–J Hamiltonian coupled to a non-interacting Hubbard layer. Using RMFT with Gutzwiller renormalization factors, we derive and solve the self-consistent mean-field equations for the superconducting order parameters.",
        "Our analysis tracks the evolution of pairing amplitudes with doping, interlayer coupling, and on-site energy offset—revealing two-gap behavior where distinct pairing symmetries can coexist or compete depending on model parameters."
      ],
      interactiveType: "rmft"
    },
    {
      index: "STUDY 03",
      domain: "SOFT MATTER · TOPOLOGICAL CLUSTERS",
      title: "Dynamics of Glassy and Disordered Systems under Shear",
      subtitle: "Following clusters, caged motion, and structural evolution",
      finding: "Topological Cluster Classification reveals how local geometric motifs stabilize caged dynamics and reorganize across temperatures.",
      paragraphs: [
        "This project examines caged particle dynamics and local structural rearrangements in sheared colloidal and glassy systems.",
        "Topological Cluster Classification (TCC) was applied to track geometric cluster populations across temperatures, identify persistent local motifs, and quantify their structural stability under shear."
      ],
      mediaHtml: `<video src="assets/media/gallery/glass.mp4" poster="assets/media/part.png" controls autoplay muted loop playsinline></video>`
    },
    {
      index: "STUDY 04",
      domain: "MOLECULAR DYNAMICS · NVE / NVT",
      title: "Molecular Dynamics Simulation with Hybrid Potentials",
      subtitle: "Custom C implementation with a hybrid Lennard–Jones–Yukawa potential",
      finding: "Built an optimized NVE/NVT C simulation engine to calibrate interaction parameters and probe thermodynamic phase transitions.",
      paragraphs: [
        "I implemented NVE (microcanonical) and NVT (canonical) molecular dynamics simulations from scratch in C, incorporating a hybrid Lennard–Jones–Yukawa pair potential.",
        "After estimating model parameters and optimizing force-loop performance, I used NVT ensembles to probe structural observables and phase transitions."
      ],
      mediaHtml: `<img src="assets/media/MolDyn.png" alt="Molecular dynamics simulation snapshot">`
    },
    {
      index: "STUDY 05",
      domain: "MATERIALS · PARTICLE SWARM OPTIMIZATION",
      title: "Structural Optimization of Carbon Clusters using Swarm Intelligence",
      subtitle: "Global energy minimization on atomistic landscapes",
      finding: "Coupling Particle Swarm Optimization with the reactive Tersoff–Brenner potential locates low-energy carbon isomers on rugged energy surfaces.",
      paragraphs: [
        "Particle Swarm Optimization (PSO) was used to search configuration space and refine carbon cluster geometries toward global energy minima.",
        "Interatomic bonding was modeled via the Tersoff–Brenner reactive empirical bond-order potential, revealing stable cluster motifs and the structural energetics that govern them."
      ],
      mediaHtml: `<img src="assets/media/atoms.webp" alt="Optimized carbon cluster configuration">`
    },
    {
      index: "STUDY 06",
      domain: "NUMERICAL ASTROPHYSICS · RELATIVISTIC HYDRODYNAMICS",
      title: "Numerical Simulation of Gamma-Ray Bursts in Wolf–Rayet Progenitor Stars",
      subtitle: "2D relativistic hydrodynamic jet propagation in PLUTO 4.0",
      finding: "Compared jet breakout times across black-hole spin regimes against existing numerical collapse models.",
      paragraphs: [
        "Long gamma-ray bursts are widely believed to originate from the rapid core collapse of massive Wolf–Rayet stars. Using the PLUTO 4.0 code, I conducted two-dimensional relativistic hydrodynamic (RHD) simulations to investigate how black hole spin affects whether a relativistic jet can break out of its stellar envelope.",
        "The stellar envelope was modeled as static, non-rotating, and non-magnetized with prescribed radial density profiles, allowing direct comparison of jet collimation and breakout times across spin regimes."
      ],
      mediaHtml: `
        <video src="assets/media/gallery/jet1.mp4" poster="assets/media/gallery/jet1.jpg" controls autoplay muted loop playsinline></video>
        <div class="sheet-gallery">
          <img src="assets/media/output1.gif" alt="Relativistic jet frame 1">
          <img src="assets/media/output2.gif" alt="Relativistic jet frame 2">
          <img src="assets/media/output3.gif" alt="Relativistic jet frame 3">
        </div>`
    }
  ];

  /* ---- Interactive Physics Lab Widgets ---- */
  function buildHubbardWidget() {
    let mode = "dxy";
    const wrap = document.createElement("div");
    wrap.className = "physics-lab-widget";
    wrap.innerHTML = `
      <div class="physics-lab-bar">
        <span class="physics-lab-title">INTERACTIVE PAIRING SYMMETRY EXPLORER</span>
        <div class="lab-switches">
          <button class="lab-switch is-on" type="button" data-mode="dxy">d_xy (Ground State)</button>
          <button class="lab-switch" type="button" data-mode="dx2y2">d_x²−y² (Competing)</button>
        </div>
      </div>
      <div class="lab-canvas-wrap">
        <svg viewBox="0 0 320 200" aria-label="Interactive pairing symmetry diagram" style="width:100%;background:#120d0a;border-radius:8px;border:1px solid rgba(212,180,134,0.2)">
          <g stroke="#d4b486" stroke-opacity="0.14" stroke-width="1">
            <line x1="40" y1="45" x2="280" y2="45"/><line x1="40" y1="100" x2="280" y2="100"/><line x1="40" y1="155" x2="280" y2="155"/>
            <line x1="80" y1="20" x2="80" y2="180"/><line x1="160" y1="20" x2="160" y2="180"/><line x1="240" y1="20" x2="240" y2="180"/>
          </g>
          <g class="lobes-dxy">
            <ellipse cx="195" cy="70" rx="32" ry="11" transform="rotate(-40 195 70)" fill="#e2c79f" fill-opacity="0.34" stroke="#e2c79f"/>
            <ellipse cx="125" cy="130" rx="32" ry="11" transform="rotate(-40 125 130)" fill="#e2c79f" fill-opacity="0.34" stroke="#e2c79f"/>
            <ellipse cx="125" cy="70" rx="32" ry="11" transform="rotate(40 125 70)" fill="#7fa49c" fill-opacity="0.34" stroke="#8ab8ae"/>
            <ellipse cx="195" cy="130" rx="32" ry="11" transform="rotate(40 195 130)" fill="#7fa49c" fill-opacity="0.34" stroke="#8ab8ae"/>
          </g>
          <g class="lobes-dx2y2" style="display:none">
            <ellipse cx="205" cy="100" rx="34" ry="11" fill="#e2c79f" fill-opacity="0.32" stroke="#e2c79f"/>
            <ellipse cx="115" cy="100" rx="34" ry="11" fill="#e2c79f" fill-opacity="0.32" stroke="#e2c79f"/>
            <ellipse cx="160" cy="60" rx="11" ry="26" fill="#7fa49c" fill-opacity="0.32" stroke="#8ab8ae"/>
            <ellipse cx="160" cy="140" rx="11" ry="26" fill="#7fa49c" fill-opacity="0.32" stroke="#8ab8ae"/>
          </g>
          <g>
            <circle cx="80" cy="45" r="5" fill="#e2c79f"/><circle cx="240" cy="45" r="5" fill="#e2c79f"/>
            <circle cx="160" cy="100" r="6.5" fill="#fff3e0"/>
            <circle cx="80" cy="155" r="5" fill="#e2c79f"/><circle cx="240" cy="155" r="5" fill="#e2c79f"/>
            <circle cx="160" cy="45" r="5" fill="#8ab8ae"/><circle cx="80" cy="100" r="5" fill="#8ab8ae"/>
            <circle cx="240" cy="100" r="5" fill="#8ab8ae"/><circle cx="160" cy="155" r="5" fill="#8ab8ae"/>
          </g>
        </svg>
        <div class="lab-readout"></div>
      </div>`;

    const dxyG = wrap.querySelector(".lobes-dxy");
    const dx2G = wrap.querySelector(".lobes-dx2y2");
    const readout = wrap.querySelector(".lab-readout");
    const render = () => {
      if (mode === "dxy") {
        dxyG.style.display = "";
        dx2G.style.display = "none";
        readout.innerHTML = `<code>Channel: d_xy (next-nearest / same-sublattice)</code><br>Pairs bridge sites of matching ionic potential (+Δ_I or −Δ_I), lowering kinetic/correlation penalty and yielding a <strong>lower ground-state energy</strong> than d_x²−y².`;
      } else {
        dxyG.style.display = "none";
        dx2G.style.display = "";
        readout.innerHTML = `<code>Channel: d_x²−y² (nearest-neighbor A–B)</code><br>Standard cuprate-like pairing connects staggered sublattices A ↔ B with energy offset 2Δ_I, resulting in a <strong>higher variational energy</strong> in this regime.`;
      }
    };
    render();
    wrap.querySelectorAll(".lab-switch").forEach(btn => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode;
        wrap.querySelectorAll(".lab-switch").forEach(b => b.classList.toggle("is-on", b === btn));
        render();
      });
    });
    return wrap;
  }

  function buildRmftWidget() {
    let coupling = "mid";
    const wrap = document.createElement("div");
    wrap.className = "physics-lab-widget";
    wrap.innerHTML = `
      <div class="physics-lab-bar">
        <span class="physics-lab-title">NICKELATE BILAYER COUPLING EXPLORER</span>
        <div class="lab-switches">
          <button class="lab-switch" type="button" data-c="low">Weak t_⊥</button>
          <button class="lab-switch is-on" type="button" data-c="mid">Intermediate t_⊥</button>
          <button class="lab-switch" type="button" data-c="high">Strong t_⊥</button>
        </div>
      </div>
      <div class="lab-canvas-wrap">
        <svg viewBox="0 0 320 190" aria-label="Nickelate bilayer coupling schematic" style="width:100%;background:#120d0a;border-radius:8px;border:1px solid rgba(212,180,134,0.2)">
          <rect x="34" y="34" width="252" height="32" rx="6" fill="#ab633f" fill-opacity="0.22" stroke="#e2c79f"/>
          <text x="46" y="54" fill="#e2c79f" font-family="DM Mono, monospace" font-size="10">Layer 1: d_x²−y² (t–J, g_t, g_J)</text>
          <rect x="34" y="124" width="252" height="32" rx="6" fill="#7fa49c" fill-opacity="0.2" stroke="#8ab8ae"/>
          <text x="46" y="144" fill="#8ab8ae" font-family="DM Mono, monospace" font-size="10">Layer 2: Interstitial IS (Hubbard)</text>
          <g class="hyb-lines" stroke="#d4b486" stroke-dasharray="4 4">
            <line x1="90" y1="66" x2="90" y2="124"/>
            <line x1="160" y1="66" x2="160" y2="124"/>
            <line x1="230" y1="66" x2="230" y2="124"/>
          </g>
          <rect class="gap-1" x="234" y="42" width="42" height="16" rx="4" fill="#e2c79f"/>
          <rect class="gap-2" x="234" y="132" width="24" height="16" rx="4" fill="#8ab8ae"/>
        </svg>
        <div class="lab-readout"></div>
      </div>`;

    const lines = wrap.querySelector(".hyb-lines");
    const gap1 = wrap.querySelector(".gap-1");
    const gap2 = wrap.querySelector(".gap-2");
    const readout = wrap.querySelector(".lab-readout");
    const render = () => {
      if (coupling === "low") {
        lines.setAttribute("stroke-width", "1");
        lines.setAttribute("opacity", "0.45");
        gap1.setAttribute("width", "44");
        gap2.setAttribute("width", "10");
        readout.innerHTML = `<code>Regime: Decoupled / Weak t_⊥</code><br>Pairing resides almost exclusively in the correlated <strong>d_x²−y² t–J layer</strong>; the interstitial metallic layer acts as a passive charge reservoir.`;
      } else if (coupling === "mid") {
        lines.setAttribute("stroke-width", "2");
        lines.setAttribute("opacity", "0.85");
        gap1.setAttribute("width", "38");
        gap2.setAttribute("width", "28");
        readout.innerHTML = `<code>Regime: Coexisting Two-Gap State</code><br>Interlayer hybridization <strong>t_⊥</strong> induces robust superconducting amplitude in the IS band alongside the correlated d-wave layer.`;
      } else {
        lines.setAttribute("stroke-width", "3.2");
        lines.setAttribute("opacity", "1");
        gap1.setAttribute("width", "22");
        gap2.setAttribute("width", "40");
        readout.innerHTML = `<code>Regime: Strong Interlayer Hybridization</code><br>Competition between intra-layer pairing and interlayer singlet formation shifts dominant gap weight across the two orbital bands.`;
      }
    };
    render();
    wrap.querySelectorAll(".lab-switch").forEach(btn => {
      btn.addEventListener("click", () => {
        coupling = btn.dataset.c;
        wrap.querySelectorAll(".lab-switch").forEach(b => b.classList.toggle("is-on", b === btn));
        render();
      });
    });
    return wrap;
  }

  function renderInteractiveOrMedia(study) {
    const holder = document.createElement("div");
    if (study.interactiveType === "hubbard") {
      holder.appendChild(buildHubbardWidget());
    } else if (study.interactiveType === "rmft") {
      holder.appendChild(buildRmftWidget());
    } else if (study.mediaHtml) {
      holder.innerHTML = study.mediaHtml;
    }
    return holder;
  }

  /* ---- Mobile Navigation ---- */
  const menuButton = $(".menu-toggle");
  const nav = $("#site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  /* ---- Hero Word Reveal ---- */
  const heroTitle = $(".txt h1");
  if (heroTitle) {
    const words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.replaceChildren(...words.map((word, index) => {
      const outer = document.createElement("span");
      const inner = document.createElement("span");
      outer.className = "w";
      inner.textContent = word;
      inner.style.setProperty("--i", index);
      outer.append(inner);
      return outer;
    }));
  }

  /* ---- Scroll Reveal & Section Spy ---- */
  const reveals = $$(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach((el, i) => {
      el.style.setProperty("--d", ((i % 4) * 0.06) + "s");
      io.observe(el);
    });

    const navLinks = $$("#site-nav > a:not(.nav-contact)");
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle("cur", a.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    ["intro", "about", "work", "skills", "other-projects", "side-projects", "contact"].forEach(id => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }

  /* ---- Scroll Progress Bar & Subtle Background Stardust ---- */
  const bar = $("#bar");
  const canvas = $("#bg");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z: Math.random() * 0.95 + 0.05,
    tone: Math.random()
  }));
  let cw = 0, ch = 0, mx = 0, my = 0, sx = 0, sy = 0, lastScrollY = window.scrollY;

  const sizeCanvas = () => {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  sizeCanvas();
  window.addEventListener("resize", sizeCanvas);
  window.addEventListener("pointermove", e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const tick = () => {
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (bar) bar.style.transform = `scaleX(${clamp(window.scrollY / maxS, 0, 1)})`;

    if (ctx && !reduced) {
      const vel = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;
      ctx.clearRect(0, 0, cw, ch);
      ctx.lineCap = "round";
      const drift = 0.00028 + Math.min(vel, 40) * 0.00004;
      const spread = Math.max(cw, ch) * 0.22;
      stars.forEach(s => {
        const z0 = s.z;
        s.z -= drift;
        if (s.z <= 0.05) {
          s.x = Math.random() * 2 - 1;
          s.y = Math.random() * 2 - 1;
          s.z = 1;
        }
        const k0 = spread / z0;
        const k1 = spread / s.z;
        const x0 = cw / 2 + s.x * k0 + sx * (1 - z0) * 18;
        const y0 = ch / 2 + s.y * k0 + sy * (1 - z0) * 18;
        const x1 = cw / 2 + s.x * k1 + sx * (1 - s.z) * 18;
        const y1 = ch / 2 + s.y * k1 + sy * (1 - s.z) * 18;
        const a = (1 - s.z) * 0.28;
        ctx.strokeStyle = s.tone < 0.65 ? `rgba(142,112,82,${a})` : `rgba(195,155,105,${a})`;
        ctx.lineWidth = (1 - s.z) * 1.3 + 0.25;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      });
    }
    if (!reduced) requestAnimationFrame(tick);
  };
  if (reduced) {
    window.addEventListener("scroll", () => {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${clamp(window.scrollY / maxS, 0, 1)})`;
    }, { passive: true });
  } else {
    requestAnimationFrame(tick);
  }

  /* ---- Study Cards: Hover Video Preview & Methodology Matrix Highlight ---- */
  const methodChips = $$("#method-chips .method-chip");
  const studyCards = $$(".study-card");

  studyCards.forEach(card => {
    const methods = (card.dataset.methods || "").split(/\s+/).filter(Boolean);
    const vid = card.querySelector("[data-hover-video] video");

    card.addEventListener("mouseenter", () => {
      methodChips.forEach(chip => chip.classList.toggle("is-lit", methods.includes(chip.dataset.method)));
      if (vid && !reduced) vid.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      methodChips.forEach(chip => chip.classList.remove("is-lit"));
      if (vid) vid.pause();
    });
  });

  /* ---- Domain Filter Pills ---- */
  const filterBtns = $$(".filter-btn");
  const studyCount = $("#study-count");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const domain = btn.dataset.domain;
      filterBtns.forEach(b => b.classList.toggle("is-active", b === btn));
      let visible = 0;
      studyCards.forEach(card => {
        const match = domain === "all" || card.dataset.domain === domain;
        card.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (studyCount) studyCount.textContent = String(visible).padStart(2, "0") + (visible === 1 ? " STUDY" : " STUDIES");
    });
  });

  /* ---- View Mode Switcher: Editorial Grid vs Lab Bench Inspector ---- */
  const gridEl = $("#research-grid");
  const benchEl = $("#lab-bench");
  const benchStage = $("#bench-stage");
  const benchItems = $$(".bench-item");
  const viewBtns = $$(".view-btn");
  let activeBenchIndex = 0;

  function renderBench(index) {
    activeBenchIndex = index;
    const study = STUDIES[index];
    benchItems.forEach((item, idx) => {
      const sel = idx === index;
      item.classList.toggle("is-selected", sel);
      item.setAttribute("aria-selected", String(sel));
    });
    benchStage.innerHTML = `
      <div class="bench-stage-top">
        <span class="study-domain">${study.index} · ${study.domain}</span>
        <button class="open-dossier" type="button" data-open-study="${index}">Expand full view <span>↗</span></button>
      </div>
      <h3>${study.title}</h3>
      <div class="bench-media-box"></div>
      <div class="dossier-highlight"><b>KEY FINDING</b>${study.finding}</div>
      <div class="bench-copy">${study.paragraphs.map(p => `<p>${p}</p>`).join("")}</div>
    `;
    benchStage.querySelector(".bench-media-box").appendChild(renderInteractiveOrMedia(study));
    benchStage.querySelector("[data-open-study]").addEventListener("click", () => openDossier(index));
  }

  benchItems.forEach(item => {
    item.addEventListener("click", () => renderBench(Number(item.dataset.bench)));
  });

  viewBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.view;
      viewBtns.forEach(b => b.classList.toggle("is-active", b === btn));
      const isBench = mode === "bench";
      gridEl.hidden = isBench;
      benchEl.hidden = !isBench;
      if (isBench && !benchStage.hasChildNodes()) renderBench(activeBenchIndex);
    });
  });

  /* ---- Research Dossier Modal ---- */
  const dossierDialog = $("#dossier-dialog");
  const dossierKicker = $("#dossier-kicker");
  const dossierTitle = $("#dossier-title");
  const dossierSubtitle = $("#dossier-subtitle");
  const dossierMedia = $("#dossier-media");
  const dossierBody = $("#dossier-body");
  let currentStudyIdx = 0;

  function populateDossier(idx) {
    currentStudyIdx = (idx + STUDIES.length) % STUDIES.length;
    const study = STUDIES[currentStudyIdx];
    dossierKicker.textContent = `${study.index} · ${study.domain}`;
    dossierTitle.textContent = study.title;
    dossierSubtitle.textContent = study.subtitle;
    dossierMedia.replaceChildren(renderInteractiveOrMedia(study));
    dossierBody.innerHTML = `
      <div class="dossier-highlight"><b>KEY FINDING</b>${study.finding}</div>
      ${study.paragraphs.map(p => `<p>${p}</p>`).join("")}
    `;
    dossierDialog.scrollTop = 0;
  }

  function openDossier(idx) {
    populateDossier(idx);
    dossierDialog.showModal();
  }

  $$("[data-open-study]").forEach(btn => {
    btn.addEventListener("click", () => openDossier(Number(btn.dataset.openStudy)));
  });
  $("#dossier-prev").addEventListener("click", () => populateDossier(currentStudyIdx - 1));
  $("#dossier-next").addEventListener("click", () => populateDossier(currentStudyIdx + 1));
  $("#dossier-close").addEventListener("click", () => dossierDialog.close());
  dossierDialog.addEventListener("click", e => { if (e.target === dossierDialog) dossierDialog.close(); });
  dossierDialog.addEventListener("close", () => { dossierMedia.replaceChildren(); });

  window.addEventListener("keydown", e => {
    if (!dossierDialog.open) return;
    if (e.key === "ArrowLeft") populateDossier(currentStudyIdx - 1);
    if (e.key === "ArrowRight") populateDossier(currentStudyIdx + 1);
  });

  /* ---- Software / Side-Project Dialog ---- */
  const projectDialog = $("#project-dialog");
  const dialogTitle = $("#dialog-title");
  const dialogBody = $(".dialog-body");
  let opener = null;

  $$(".card-open").forEach(btn => {
    btn.addEventListener("click", () => {
      opener = btn;
      const article = btn.closest("article");
      dialogTitle.textContent = article.querySelector("h3").textContent.trim();
      dialogBody.replaceChildren(...Array.from(article.querySelector(".long-description").children, n => n.cloneNode(true)));
      projectDialog.showModal();
    });
  });

  $("#project-close").addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", e => { if (e.target === projectDialog) projectDialog.close(); });
  projectDialog.addEventListener("close", () => {
    dialogBody.replaceChildren();
    if (opener) opener.focus();
  });
})();
