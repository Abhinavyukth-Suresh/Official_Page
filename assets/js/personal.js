(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* =========================================================
     EVENT ALBUM MANIFEST (ALL PHOTOS & VIDEOS PER EVENT)
     ========================================================= */
  const ALBUMS = [
    {
      id: "iiser",
      kicker: "CHAPTER 01 · IISER THIRUVANANTHAPURAM",
      title: "IISER Memories",
      desc: "Polaroid prints, late-night campus walks, and unscripted moments from life at IISER TVM.",
      items: [
        { type: "img", src: "assets/personal/IISER_MEMORIES/PXL_20250324_140448988.MP~3.jpg", label: "Friends Polaroid under string lights" },
        { type: "vid", src: "assets/personal/IISER_MEMORIES/VID_20261207_231358_810.mp4", label: "Campus clip I" },
        { type: "vid", src: "assets/personal/IISER_MEMORIES/VID_20261207_231409_874.mp4", label: "Campus clip II" }
      ]
    },
    {
      id: "badminton",
      kicker: "CHAPTER 02 · INTER-IISER SPORTS MEET",
      title: "Badminton & IISM",
      desc: "Mid-air jump smashes, final-game rallies, and team spirit across Inter-IISER tournaments.",
      items: [
        { type: "img", src: "assets/personal/Badminton/IISM_2023.jpg", label: "IISM 2023 — Mid-air smash" },
        { type: "img", src: "assets/personal/Badminton/IISM_2022.jpg", label: "IISM 2022 — Court moment" },
        { type: "vid", src: "assets/personal/Badminton/FinalGame_IISER.mp4", label: "Final Game — IISER" },
        { type: "vid", src: "assets/personal/Badminton/Badmin_TeamIISER.mp4", label: "Team IISER on court" },
        { type: "vid", src: "assets/personal/Badminton/IISM.mp4", label: "IISM tournament rally" },
        { type: "vid", src: "assets/personal/Badminton/VID_20261207_231701_390.mp4", label: "Practice & court clip" }
      ]
    },
    {
      id: "pune",
      kicker: "CHAPTER 03 · PUNE",
      title: "Pune",
      desc: "Glowing architecture at night, floating red balloons, evening strolls, and city light.",
      items: [
        { type: "img", src: "assets/personal/Pune/IMG_20251220_205244.jpg", label: "Night dome & red balloons" },
        { type: "img", src: "assets/personal/Pune/IMG_20261208_124546_0237.jpg", label: "Pune frame II" },
        { type: "img", src: "assets/personal/Pune/IMG_20261208_124551_0143.jpg", label: "Pune frame III" },
        { type: "img", src: "assets/personal/Pune/IMG_20261208_124556_0609.jpg", label: "Pune frame IV" },
        { type: "img", src: "assets/personal/Pune/IMG_20261208_124634_0180.jpg", label: "Pune frame V" },
        { type: "vid", src: "assets/personal/Pune/VID_20261207_231604_396.mp4", label: "Pune reel I" },
        { type: "vid", src: "assets/personal/Pune/VID_20261207_231616_760.mp4", label: "Pune reel II" },
        { type: "vid", src: "assets/personal/Pune/VID_20261207_231624_208.mp4", label: "Pune reel III" }
      ]
    },
    {
      id: "tvm",
      kicker: "CHAPTER 04 · THIRUVANANTHAPURAM",
      title: "Trivandrum",
      desc: "Neon auto-rickshaw nights, misty hills, coastal light, and everyday Kerala warmth.",
      items: [
        { type: "img", src: "assets/personal/TVM/PXL_20250224_195512540.PORTRAIT.jpg", label: "Neon street trails from an auto" },
        { type: "img", src: "assets/personal/TVM/20220430_094144.jpg", label: "TVM frame II" },
        { type: "img", src: "assets/personal/TVM/20220430_094652.jpg", label: "TVM frame III" },
        { type: "img", src: "assets/personal/TVM/SGCAM_20260208_181334161.jpg", label: "TVM dusk IV" },
        { type: "img", src: "assets/personal/TVM/SGCAM_20260228_183158998.jpg", label: "TVM dusk V" },
        { type: "vid", src: "assets/personal/TVM/VID_20261207_231517_025.mp4", label: "Trivandrum clip" }
      ]
    },
    {
      id: "goa",
      kicker: "CHAPTER 05 · OLD GOA & COAST",
      title: "Goa",
      desc: "Sun-washed stone facades in Old Goa, golden afternoons, and coastal evenings.",
      items: [
        { type: "img", src: "assets/personal/GOA/IMG-20240306-WA0004.jpg", label: "Basilica of Bom Jesus in golden light" },
        { type: "img", src: "assets/personal/GOA/IMG20240304215925.jpg", label: "Goa evening II" },
        { type: "img", src: "assets/personal/GOA/IMG20240305174456.jpg", label: "Goa golden hour III" },
        { type: "vid", src: "assets/personal/GOA/VID_20261207_231719_382.mp4", label: "Goa reel" }
      ]
    },
    {
      id: "hometown",
      kicker: "CHAPTER 06 · HOMETOWN · 2021",
      title: "Hometown",
      desc: "Quiet pathways, twilight skies, and unhurried frames from back home.",
      items: [
        { type: "img", src: "assets/personal/HomeTown/20210207_175350.jpg", label: "Afternoon pathway" },
        { type: "img", src: "assets/personal/HomeTown/20210311_173508.jpg", label: "Hometown frame II" },
        { type: "img", src: "assets/personal/HomeTown/20210416_222533.jpg", label: "Hometown night III" },
        { type: "img", src: "assets/personal/HomeTown/20210821_194617.jpg", label: "Hometown dusk IV" },
        { type: "img", src: "assets/personal/HomeTown/20211007_181634.jpg", label: "Hometown sky V" },
        { type: "img", src: "assets/personal/HomeTown/20211102_110509.jpg", label: "Hometown morning VI" }
      ]
    }
  ];

  /* ---- Mobile Navigation ---- */
  const menuBtn = $(".menu-toggle");
  const nav = $("#p-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  /* =========================================================
     BACKGROUND MUSIC CONTROLLER (A THOUSAND YEARS)
     ========================================================= */
  const audioEl = $("#bg-music");
  const audioPill = $("#audio-pill");
  const audioToggle = $("#audio-toggle");
  const audioStatus = $("#audio-status");
  let userPaused = false;

  function syncAudioUI(playing) {
    if (!audioPill || !audioToggle || !audioStatus) return;
    audioPill.classList.toggle("is-playing", playing);
    audioToggle.setAttribute("aria-pressed", String(playing));
    audioStatus.textContent = playing ? "PLAYING · AMBIENT SCORE" : "PAUSED · CLICK TO PLAY";
  }

  function startMusic() {
    if (!audioEl || userPaused || !audioEl.paused) return;
    audioEl.volume = 0.45;
    audioEl.play().then(() => {
      syncAudioUI(true);
      removeUnlockListeners();
    }).catch(() => {
      syncAudioUI(false);
    });
  }

  function removeUnlockListeners() {
    window.removeEventListener("pointerdown", startMusic);
    window.removeEventListener("keydown", startMusic);
    window.removeEventListener("touchstart", startMusic);
  }

  if (audioEl && audioToggle) {
    audioToggle.addEventListener("click", e => {
      e.stopPropagation();
      if (audioEl.paused) {
        userPaused = false;
        audioEl.volume = 0.45;
        audioEl.play().then(() => syncAudioUI(true)).catch(() => {});
      } else {
        userPaused = true;
        audioEl.pause();
        syncAudioUI(false);
      }
    });

    startMusic();
    window.addEventListener("pointerdown", startMusic, { passive: true });
    window.addEventListener("keydown", startMusic, { passive: true });
    window.addEventListener("touchstart", startMusic, { passive: true });
  }

  /* =========================================================
     DARKROOM TUNGSTEN AMBER AMBIENT CANVAS
     ========================================================= */
  const canvas = $("#pigment-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let cw = 0, ch = 0, mx = 0, my = 0, sx = 0, sy = 0;

  const blooms = [
    { rx: 0.18, ry: 0.22, r: 0.38, color: [200, 148, 82], alpha: 0.09, speed: 0.20, phase: 0.0 },
    { rx: 0.54, ry: 0.50, r: 0.44, color: [168, 114, 62], alpha: 0.08, speed: 0.16, phase: 1.4 },
    { rx: 0.78, ry: 0.28, r: 0.34, color: [219, 168, 104], alpha: 0.08, speed: 0.22, phase: 2.8 },
    { rx: 0.74, ry: 0.78, r: 0.38, color: [132, 88, 52],  alpha: 0.09, speed: 0.18, phase: 4.1 }
  ];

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

  function drawPigment(t) {
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    const scrollRatio = clamp(window.scrollY / Math.max(1, document.documentElement.scrollHeight - ch), 0, 1);
    const diagShift = (scrollRatio - 0.5) * 72;

    blooms.forEach((b, i) => {
      const wobbleX = Math.sin(t * b.speed + b.phase) * 28 + sx * (16 + i * 4);
      const wobbleY = Math.cos(t * (b.speed * 0.85) + b.phase) * 24 + sy * (14 + i * 4);
      const cx = b.rx * cw + wobbleX + diagShift * (i % 2 === 0 ? 0.6 : -0.5);
      const cy = b.ry * ch + wobbleY + diagShift * 0.4;
      const rad = Math.max(cw, ch) * b.r;
      const [r, g, bl] = b.color;
      const grad = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
      grad.addColorStop(0, `rgba(${r},${g},${bl},${b.alpha})`);
      grad.addColorStop(0.55, `rgba(${r},${g},${bl},${(b.alpha * 0.42).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${bl},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /* =========================================================
     3D FULL-LOOP 35MM FILM ROLL ENGINE (+X OBLIQUE ROTATION)
     - 6 frames spaced at 60° form a closed 360° 3D cylinder
     - Drum rotates in +X (rotateY(+24deg) + 3D oscillation + drag)
       so the curved back of the film strip is visible in 3D
     ========================================================= */
  const reelTrack = $("#reel-track");
  const reelStage = $("#reel-stage");
  const cylinder = $("#reel-cylinder");
  const frames = $$(".film-frame");
  const dotBtns = $$("#reel-dots button");
  const wheelIcon = $("#reel-wheel-icon");
  const angleReadout = $("#reel-angle");
  const yawTag = $("#reel-yaw-tag");
  const ribbon = $("#scroll-ribbon");
  const STEP_DEG = 60; // 6 frames * 60° = complete 360° closed film loop
  let isGridMode = false;

  // Interactive +X horizontal drag orbit state
  let baseYawDeg = 24; // Default +X rotation exposing the back arc of the reel
  let dragYawOffset = 0;
  let smoothYawDeg = 24;
  let isDragging = false;
  let dragStartX = 0;
  let dragMoved = false;
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  frames.forEach(frame => {
    const vids = Array.from(frame.querySelectorAll(".stack-layer video"));
    frame.addEventListener("mouseenter", () => {
      if (!reduced) vids.forEach(v => v.play().catch(() => {}));
    });
    frame.addEventListener("mouseleave", () => {
      vids.forEach(v => v.pause());
    });
  });

  if (reelStage) {
    reelStage.addEventListener("pointerdown", e => {
      if (isGridMode || e.target.closest(".reel-hud")) return;
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      reelStage.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", e => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) dragMoved = true;
      dragYawOffset = clamp(dx * 0.14, -14, 34);
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      reelStage.classList.remove("is-dragging");
      // Gently settle back toward the signature +24° +X angle
      dragYawOffset = 0;
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
  }

  function updateFilmRoll(t = 0) {
    const vh = window.innerHeight;
    const maxS = Math.max(1, document.documentElement.scrollHeight - vh);
    if (ribbon) ribbon.style.transform = `scaleX(${clamp(window.scrollY / maxS, 0, 1)})`;

    if (reduced || isGridMode || !reelTrack) {
      if (cylinder) cylinder.style.transform = "";
      frames.forEach(f => {
        f.style.transform = "";
        f.style.opacity = "";
        f.style.filter = "";
        f.style.visibility = "";
        f.style.pointerEvents = "";
        f.classList.add("in-focus");
      });
      return;
    }

    const rect = reelTrack.getBoundingClientRect();
    const totalTravel = Math.max(1, rect.height - vh);
    const scrolled = clamp(-rect.top, 0, totalTravel);
    const progress = scrolled / totalTravel;

    // Track scroll velocity for organic 3D inertia
    const currentScrollY = window.scrollY;
    const rawVel = clamp((currentScrollY - lastScrollY) * 0.08, -10, 10);
    lastScrollY = currentScrollY;
    scrollVelocity += (rawVel - scrollVelocity) * 0.14;

    const totalRotDeg = progress * (frames.length - 1) * STEP_DEG;
    if (wheelIcon) wheelIcon.style.transform = `rotate(${totalRotDeg.toFixed(1)}deg)`;
    if (angleReadout) angleReadout.textContent = `${Math.round(totalRotDeg)}°`;

    // Smooth +X 3D oscillation + pointer parallax + scroll momentum
    const breathYaw = Math.sin(t * 0.85) * 3.8;
    const breathPitch = Math.cos(t * 0.65) * 1.4;
    const targetYaw = clamp(
      baseYawDeg + breathYaw + dragYawOffset + sx * 4.5 + Math.abs(scrollVelocity) * 0.75,
      12,
      54
    );
    smoothYawDeg += (targetYaw - smoothYawDeg) * 0.08;

    const shiftX = (smoothYawDeg - 16) * 1.15;
    const tiltZ = -2.2 - (smoothYawDeg - 24) * 0.06;
    const pitchX = 3.5 + breathPitch - sy * 2.2;

    if (cylinder) {
      cylinder.style.transform =
        `translate3d(${shiftX.toFixed(1)}px, 0px, -45px) ` +
        `rotateY(${smoothYawDeg.toFixed(2)}deg) ` +
        `rotateX(${pitchX.toFixed(2)}deg) ` +
        `rotateZ(${tiltZ.toFixed(2)}deg)`;
    }
    if (yawTag) yawTag.textContent = `+${Math.round(smoothYawDeg)}° X`;

    const narrow = window.innerWidth <= 820;
    const radius = narrow ? 355 : 410;
    let bestIdx = 0;
    let bestAbsDeg = Infinity;

    frames.forEach((frame, i) => {
      // Wrap angle cleanly to [-180, 180] so all 6 frames form a continuous 360° drum
      let relDeg = (i * STEP_DEG - totalRotDeg) % 360;
      if (relDeg > 180) relDeg -= 360;
      if (relDeg < -180) relDeg += 360;
      const absDeg = Math.abs(relDeg);

      if (absDeg < bestAbsDeg) {
        bestAbsDeg = absDeg;
        bestIdx = i;
      }

      frame.style.visibility = "visible";
      const rad = (relDeg * Math.PI) / 180;
      const y = radius * Math.sin(rad);
      const z = radius * (Math.cos(rad) - 1);
      const rotX = -relDeg;

      // Front frames (absDeg <= 90) are crisp & bright; back frames (absDeg > 90) stay visible as the curved celluloid back
      const isBackHalf = absDeg > 90;
      const opacity = isBackHalf
        ? clamp(0.84 - ((absDeg - 90) / 90) * 0.24, 0.56, 0.84)
        : clamp(1.06 - (absDeg / 90) * 0.14, 0.90, 1);
      const brightness = isBackHalf
        ? clamp(0.82 - ((absDeg - 90) / 90) * 0.22, 0.58, 0.82)
        : clamp(1.0 - (absDeg / 90) * 0.14, 0.84, 1);
      const blur = isBackHalf
        ? (0.6 + ((absDeg - 90) / 90) * 1.1).toFixed(2)
        : "0";
      const zIndex = Math.round(200 - absDeg);

      frame.style.transform = `translate3d(0px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg)`;
      frame.style.opacity = opacity.toFixed(3);
      frame.style.filter = blur === "0"
        ? `brightness(${brightness.toFixed(2)})`
        : `blur(${blur}px) brightness(${brightness.toFixed(2)})`;
      frame.style.zIndex = String(zIndex);
      frame.style.pointerEvents = absDeg < 58 ? "auto" : "none";
      frame.classList.toggle("in-focus", absDeg < 22);
    });

    dotBtns.forEach((btn, idx) => btn.classList.toggle("is-active", idx === bestIdx));
  }

  function jumpToFrame(idx) {
    if (!reelTrack) return;
    if (isGridMode) {
      frames[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const vh = window.innerHeight;
    const trackTop = reelTrack.getBoundingClientRect().top + window.scrollY;
    const totalTravel = Math.max(1, reelTrack.offsetHeight - vh);
    const targetProgress = clamp(idx / Math.max(1, frames.length - 1), 0, 1);
    window.scrollTo({
      top: trackTop + targetProgress * totalTravel,
      behavior: "smooth"
    });
  }

  dotBtns.forEach(btn => {
    btn.addEventListener("click", () => jumpToFrame(Number(btn.dataset.idx)));
  });

  $$("[data-jump-idx]").forEach(btn => {
    btn.addEventListener("click", () => jumpToFrame(Number(btn.dataset.jumpIdx)));
  });

  let startTime = performance.now();
  function frameLoop(now) {
    const t = (now - startTime) / 1000;
    sx += (mx - sx) * 0.05;
    sy += (my - sy) * 0.05;
    if (!reduced) drawPigment(t);
    updateFilmRoll(t);
    if (!reduced) requestAnimationFrame(frameLoop);
  }

  if (reduced) {
    drawPigment(0);
    updateFilmRoll(0);
    window.addEventListener("scroll", () => updateFilmRoll(0), { passive: true });
  } else {
    drawPigment(0);
    updateFilmRoll(0);
    requestAnimationFrame(frameLoop);
  }

  /* ---- Reel vs Contact Sheet Grid Switch ---- */
  const modeBtns = $$(".mode-btn");
  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      isGridMode = btn.dataset.mode === "grid";
      modeBtns.forEach(b => b.classList.toggle("is-active", b === btn));
      reelTrack.classList.toggle("is-grid", isGridMode);
      updateFilmRoll(0);
    });
  });

  /* =========================================================
     EVENT ALBUM MODAL & LIGHTBOX
     ========================================================= */
  const albumDialog = $("#album-dialog");
  const albumKicker = $("#album-kicker");
  const albumTitle = $("#album-title");
  const albumDesc = $("#album-desc");
  const albumGrid = $("#album-grid");
  let currentAlbumIdx = 0;

  const lightbox = $("#p-lightbox");
  const plbStage = $("#plb-stage");
  const plbTitle = $("#plb-title");
  const plbCount = $("#plb-count");
  let currentMediaIdx = 0;

  function renderAlbum(idx) {
    currentAlbumIdx = (idx + ALBUMS.length) % ALBUMS.length;
    const ev = ALBUMS[currentAlbumIdx];
    albumKicker.textContent = `${ev.kicker} · ${ev.items.length} ITEMS`;
    albumTitle.textContent = ev.title;
    albumDesc.textContent = ev.desc;

    albumGrid.replaceChildren(...ev.items.map((item, mIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "album-tile";
      btn.setAttribute("aria-label", `Open ${item.label}`);
      if (item.type === "img") {
        btn.innerHTML = `<img src="${item.src}" alt="${item.label}" loading="lazy">`;
      } else {
        btn.innerHTML = `<video src="${item.src}" muted loop playsinline preload="metadata"></video><span class="album-play-badge">▶ VIDEO</span>`;
        btn.addEventListener("mouseenter", () => btn.querySelector("video").play().catch(() => {}));
        btn.addEventListener("mouseleave", () => btn.querySelector("video").pause());
      }
      btn.addEventListener("click", () => openLightbox(mIdx));
      return btn;
    }));
    albumDialog.scrollTop = 0;
  }

  function openAlbumById(id) {
    const idx = ALBUMS.findIndex(a => a.id === id);
    if (idx < 0) return;
    renderAlbum(idx);
    albumDialog.showModal();
  }

  frames.forEach(frame => {
    frame.addEventListener("click", () => {
      if (dragMoved) {
        dragMoved = false;
        return;
      }
      openAlbumById(frame.dataset.album);
    });
  });

  $("#album-prev-ev").addEventListener("click", () => renderAlbum(currentAlbumIdx - 1));
  $("#album-next-ev").addEventListener("click", () => renderAlbum(currentAlbumIdx + 1));
  $("#album-close").addEventListener("click", () => albumDialog.close());
  albumDialog.addEventListener("click", e => { if (e.target === albumDialog) albumDialog.close(); });
  albumDialog.addEventListener("close", () => { albumGrid.replaceChildren(); });

  function renderLightboxItem(mIdx) {
    const ev = ALBUMS[currentAlbumIdx];
    currentMediaIdx = (mIdx + ev.items.length) % ev.items.length;
    const item = ev.items[currentMediaIdx];
    plbStage.innerHTML = item.type === "img"
      ? `<img src="${item.src}" alt="${item.label}">`
      : `<video src="${item.src}" controls autoplay loop playsinline></video>`;
    plbTitle.textContent = item.label;
    plbCount.textContent = `${currentMediaIdx + 1} / ${ev.items.length}`;
  }

  function openLightbox(mIdx) {
    renderLightboxItem(mIdx);
    lightbox.showModal();
  }

  $("#plb-prev").addEventListener("click", () => renderLightboxItem(currentMediaIdx - 1));
  $("#plb-next").addEventListener("click", () => renderLightboxItem(currentMediaIdx + 1));
  $("#plb-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("close", () => { plbStage.innerHTML = ""; });

  window.addEventListener("keydown", e => {
    if (lightbox.open) {
      if (e.key === "ArrowLeft") renderLightboxItem(currentMediaIdx - 1);
      if (e.key === "ArrowRight") renderLightboxItem(currentMediaIdx + 1);
    } else if (albumDialog.open) {
      if (e.key === "ArrowLeft") renderAlbum(currentAlbumIdx - 1);
      if (e.key === "ArrowRight") renderAlbum(currentAlbumIdx + 1);
    }
  });
})();