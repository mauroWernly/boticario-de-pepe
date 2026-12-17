
document.addEventListener("DOMContentLoaded", () => {
  const PALETTES = [
    { id: "velvet",    name: "Velvet Hour",   ground: "#1D1B2C", surface: "#27253A", ink: "#EADBB8", gilt: "#D2B47A", accent: "#5E9A98", icon: "ph-moon-stars",
      note: "Deep plum and soft teal. Like a jazz bar hidden inside a library." },
    { id: "green",     name: "Library Green", ground: "#111A15", surface: "#18241D", ink: "#E8DCC0", gilt: "#C49A58", accent: "#9E3B32", icon: "ph-books",
      note: "The classic. Green-black walls and old gold." },
    { id: "oxblood",   name: "Oxblood Study", ground: "#1C1412", surface: "#281B17", ink: "#EBDCC5", gilt: "#C9A062", accent: "#A8402F", icon: "ph-feather",
      note: "Warm red-brown. Leather chairs and a fire going." },
    { id: "fog",       name: "Fog Platform",  ground: "#191D21", surface: "#22282D", ink: "#E5E1D7", gilt: "#C9A15E", accent: "#A3473A", icon: "ph-clock",
      note: "Cool grey and gaslight. An old train station in the rain." },
    { id: "parchment", name: "Parchment",     ground: "#EDE3CF", surface: "#F5EEDF", ink: "#2A1E16", gilt: "#7E5F28", accent: "#8A2A22", icon: "ph-scroll",
      note: "The light version. Dark ink on old paper." },
  ];
  const root = document.documentElement;
  const sws = document.getElementById("sws");
  const grid = document.getElementById("palGrid");
  const dockName = document.getElementById("dockName");

  PALETTES.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "sw"; b.dataset.p = p.id;
    b.setAttribute("aria-label", p.name); b.title = p.name;
    b.style.setProperty("--a", p.ground); b.style.setProperty("--b", p.gilt);
    sws.appendChild(b);

    const c = document.createElement("button");
    c.className = "plate pal reveal-plate"; c.dataset.p = p.id; c.style.setProperty("--i", i);
    c.innerHTML =
      `<div class="chip" style="background:${p.ground};color:${p.gilt}"><i class="ph-light ${p.icon}"></i>` +
      `<span class="dots"><span style="background:${p.surface};border:1px solid ${p.gilt}55"></span><span style="background:${p.ink}"></span><span style="background:${p.gilt}"></span><span style="background:${p.accent}"></span></span></div>` +
      `<div><h3>${p.name}</h3><p class="desc">${p.note}</p><span class="now sc">Now reading</span></div>`;
    grid.appendChild(c);
  });

  function setPalette(id) {
    const p = PALETTES.find((x) => x.id === id);
    if (!p) return;
    root.dataset.palette = id;
    document.querySelectorAll("[data-p]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.p === id)));
    if (dockName.textContent !== p.name) {
      dockName.classList.add("swap");
      setTimeout(() => { dockName.textContent = p.name; dockName.classList.remove("swap"); }, 200);
    }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-p]");
    if (t) setPalette(t.dataset.p);
  });
  let start = "velvet";
  try { const q = new URLSearchParams(location.search).get("palette"); if (q) start = q; } catch (e) {}
  setPalette(start);

  // Ink in on scroll
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-inked"); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll(".rule, .reveal, .dropcap").forEach((el) => {
    if (el.id === "heroRule") return;
    io.observe(el);
  });
  // Plates start clipped to zero width, which Chrome counts as 0% visible, so watch their container instead
  const plateIo = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll(":scope > .reveal-plate").forEach((p) => p.classList.add("is-inked"));
    plateIo.unobserve(e.target);
  }), { threshold: 0.1 });
  new Set([...document.querySelectorAll(".reveal-plate")].map((p) => p.parentElement)).forEach((g) => plateIo.observe(g));
  setTimeout(() => document.getElementById("heroRule").classList.add("is-inked"), 750);

  // Replay the ink rule
  const rr = document.getElementById("replayRule");
  document.getElementById("replay").addEventListener("click", () => {
    rr.classList.remove("is-inked"); void rr.getBoundingClientRect();
    requestAnimationFrame(() => rr.classList.add("is-inked"));
  });

  // Books on the shelf
  const CAPS = [
    ["Gilt", "One flat gold for the lines, frames and big titles. Never shiny, never a gradient."],
    ["Serif type", "Old Garamond-style letters. The same kind of type printers trusted for centuries."],
    ["Plates", "Cards get framed like pictures in an old book, with a small caption on top."],
    ["Chapters", "Sections get numbered like chapters, so the page reads like a story."],
    ["Colophon", "The footer turns into a printer's note. A small, nice touch at the very end."],
    ["Wax seal", "A wax seal shows up when something goes right, like a sign-up or an order."],
  ];
  const capLabel = document.getElementById("capLabel");
  const capText = document.getElementById("capText");
  const books = document.querySelectorAll(".book");
  function pick(book) {
    const k = +book.dataset.k;
    const was = book.classList.contains("is-out");
    books.forEach((b) => b.classList.remove("is-out"));
    capText.classList.add("swap");
    setTimeout(() => {
      if (was) {
        capLabel.textContent = "Plate I ┬╖ The shelf";
        capText.textContent = "Each book on the shelf is one piece of the style. Click one to pull it out.";
      } else {
        book.classList.add("is-out");
        capLabel.textContent = "Plate I ┬╖ " + CAPS[k][0];
        capText.textContent = CAPS[k][1];
      }
      capText.classList.remove("swap");
    }, 220);
  }
  books.forEach((b) => {
    b.addEventListener("click", () => pick(b));
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(b); } });
  });

  // Reading progress ribbon
  const prog = document.getElementById("progress");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Mobile index
  const mb = document.querySelector(".menu-btn");
  const mi = document.getElementById("mindex");
  mb.addEventListener("click", () => {
    const open = mi.classList.toggle("open");
    mb.setAttribute("aria-expanded", String(open));
    mb.innerHTML = open ? '<i class="ph-light ph-x"></i>' : '<i class="ph-light ph-list"></i>';
  });
  mi.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { mi.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); mb.innerHTML = '<i class="ph-light ph-list"></i>'; }));

  // Bookplate
  const input = document.getElementById("bpInput");
  const nameEl = document.getElementById("bpName");
  const field = document.getElementById("bpField");
  const msg = document.getElementById("bpMsg");
  const seal = document.getElementById("seal");
  const sealLetter = document.getElementById("sealLetter");
  const btn = document.getElementById("bpBtn");
  input.addEventListener("input", () => {
    const v = input.value.trim();
    nameEl.innerHTML = "";
    if (v) nameEl.textContent = v; else nameEl.innerHTML = '<span class="ph">Your Name</span>';
    field.classList.remove("err"); msg.textContent = ""; msg.classList.remove("ok");
    seal.classList.remove("on");
    btn.innerHTML = 'Stamp it <i class="ph-light ph-seal"></i>';
  });
  document.getElementById("bpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) {
      field.classList.add("err"); msg.classList.remove("ok");
      msg.textContent = "ΓÇá Add a name first, then stamp it.";
      input.focus();
      return;
    }
    sealLetter.textContent = v[0].toUpperCase();
    seal.classList.remove("on"); void seal.getBoundingClientRect();
    requestAnimationFrame(() => seal.classList.add("on"));
    msg.classList.add("ok");
    msg.textContent = "Sealed. This page is officially yours.";
    btn.innerHTML = 'Stamped <i class="ph-light ph-check"></i>';
  });
});
