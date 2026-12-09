(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const mb = $(".menu-toggle");
  const nav = $("#site-nav");
  if (mb && nav) {
    mb.addEventListener("click", () => {
      const o = mb.getAttribute("aria-expanded") === "true";
      mb.setAttribute("aria-expanded", String(!o));
      nav.classList.toggle("is-open", !o);
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      mb.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  const items = $$(".g-item");
  const grid = $(".g-grid");
  let cols = 0;
  items.forEach(it => {
    const [a, b] = it.querySelector(".g-media").style.getPropertyValue("--ar").split("/");
    it._ar = a / b;
  });

  const layout = force => {
    const w = grid.clientWidth;
    const n = w < 640 ? 1 : w < 900 ? 2 : 3;
    if (!force && n === cols) return;
    cols = n;
    const cw = (w - 20 * (n - 1)) / n;
    const hs = Array(n).fill(0);
    const cs = Array.from({ length: n }, () => {
      const d = document.createElement("div");
      d.className = "g-col";
      return d;
    });
    items.forEach(it => {
      if (it.classList.contains("hide")) {
        cs[0].append(it);
        return;
      }
      const k = hs.indexOf(Math.min(...hs));
      cs[k].append(it);
      hs[k] += cw / it._ar + 84;
    });
    grid.replaceChildren(...cs);
  };
  layout(true);
  addEventListener("resize", () => layout());

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const t = e.target;
      t.classList.add("in");
      io.unobserve(t);
      setTimeout(() => t.style.setProperty("--d", "0s"), 1300);
    }
  }), { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
  items.forEach((el, i) => {
    el.style.setProperty("--d", (i % 3) * 0.08 + "s");
    io.observe(el);
  });

  const vio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      if (!reduced) e.target.play().catch(() => {});
    } else {
      e.target.pause();
    }
  }), { threshold: 0.25 });
  $$(".g-media video").forEach(v => vio.observe(v));

  const chips = $$(".filters button");
  const count = $("#gcount");
  chips.forEach(chip => chip.addEventListener("click", () => {
    let n = 0;
    chips.forEach(c => c.classList.toggle("on", c === chip));
    items.forEach(it => {
      const show = chip.dataset.f === "all" || it.dataset.cat === chip.dataset.f;
      it.classList.toggle("hide", !show);
      if (show) {
        n++;
        it.classList.remove("flash");
        void it.offsetWidth;
        it.classList.add("flash");
      }
    });
    layout(true);
    count.textContent = n + " ITEMS";
  }));

  const lb = $(".lightbox");
  const stage = $(".lb-stage");
  let list = [];
  let cur = 0;
  const fill = () => {
    const it = list[cur];
    const t = it.dataset.type;
    const s = it.dataset.src;
    stage.innerHTML = t === "img"
      ? `<img src="${s}" alt="${it.dataset.title}">`
      : `<video src="${s}" ${t === "vid" ? "controls " : "muted "}autoplay loop playsinline></video>`;
    $(".lb-title").textContent = it.dataset.title;
    $(".lb-tag").textContent = it.dataset.tag;
    $(".lb-count").textContent = `${cur + 1} / ${list.length}`;
    stage.classList.remove("swap");
  };
  const show = () => {
    stage.classList.add("swap");
    reduced ? fill() : setTimeout(fill, 150);
  };
  const step = d => {
    cur = (cur + d + list.length) % list.length;
    show();
  };
  items.forEach(it => it.addEventListener("click", () => {
    list = items.filter(x => !x.classList.contains("hide"));
    cur = list.indexOf(it);
    fill();
    lb.showModal();
  }));
  $(".lb-close").addEventListener("click", () => lb.close());
  $(".prev").addEventListener("click", () => step(-1));
  $(".next").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => { stage.innerHTML = ""; });
  addEventListener("keydown", e => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  addEventListener("scroll", () => {
    $("#bar").style.transform = `scaleX(${clamp(scrollY / maxScroll(), 0, 1)})`;
  }, { passive: true });
})();
