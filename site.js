// asufiji.com: the phone menu, headings that arrive once, and films that only run while seen.
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
root.classList.add("js");

// ---------- headings ----------
const heads = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); heads.unobserve(e.target); }
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".up").forEach((el) => {
  // each word comes up behind its own line, one after another; a year does it digit by digit
  const text = el.textContent, bits = el.hasAttribute("data-digits") ? [...text] : text.split(" ");
  el.setAttribute("aria-label", text);
  el.replaceChildren(...bits.flatMap((b, i) => {
    const m = document.createElement("span"), s = document.createElement("span");
    m.className = "m"; m.setAttribute("aria-hidden", "true"); s.textContent = b; s.style.setProperty("--i", i); m.append(s);
    return i && !el.hasAttribute("data-digits") ? [" ", m] : [m];
  }));
  heads.observe(el);
});

// ---------- film ----------
// each loop lies over a still of its own first frame. it is fetched only when it is about to be seen,
// plays while it is on screen, and is left as the still for anyone who asked for less motion or less data
const phone = matchMedia("(max-width: 760px)").matches;
document.querySelectorAll("video[data-sea]").forEach((v) => {
  const at = v.dataset.sea + (phone ? "phone" : "wide");
  for (const [end, type] of [[".hevc.mp4", 'video/mp4; codecs="hvc1.1.6.L120.90"'], [".mp4", "video/mp4"]])
    if (v.canPlayType(type) === "probably" || end === ".mp4") { v.dataset.src = at + end; break; }
});
const calm = still || navigator.connection?.saveData;
if (!calm) {
  const films = new IntersectionObserver((es) => {
    for (const { target: v, isIntersecting } of es) {
      if (!isIntersecting) { v.pause(); continue; }
      if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.addEventListener("playing", () => v.classList.add("on"), { once: true }); }
      v.play().catch(() => {});
    }
  }, { rootMargin: "10% 0px" });
  document.querySelectorAll("video").forEach((v) => films.observe(v));
}

// ---------- next page ----------
// chrome fetches the other pages ahead of time (speculation rules in each head). safari has no such rules, so
// there a page is fetched when a finger or cursor reaches its link
if (!HTMLScriptElement.supports?.("speculationrules")) {
  const had = new Set();
  const get = (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a || a.origin !== location.origin || a.pathname === location.pathname || had.has(a.pathname)) return;
    had.add(a.pathname); fetch(a.pathname, { priority: "low" }).catch(() => {});
  };
  addEventListener("pointerover", get, { passive: true }); addEventListener("touchstart", get, { passive: true });
}

// ---------- phone menu ----------
const menu = document.querySelector(".menu"), bar = document.querySelector(".bar");
if (menu) {
  const rest = document.querySelectorAll("main, footer");
  const set = (on) => {
    bar.classList.toggle("open", on);
    menu.setAttribute("aria-expanded", String(on)); menu.textContent = on ? "Close" : "Menu";
    root.style.overflow = on ? "hidden" : "";
    rest.forEach((el) => { el.inert = on; });
  };
  menu.addEventListener("click", () => set(!bar.classList.contains("open")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && bar.classList.contains("open")) { set(false); menu.focus(); } });
  matchMedia("(min-width: 761px)").addEventListener("change", () => set(false));
  addEventListener("pagehide", () => set(false));
}

// ---------- the members shell: accounts are not open yet, so say so ----------
const login = document.querySelector(".login");
login?.addEventListener("submit", (e) => { e.preventDefault(); login.querySelector(".up-msg").textContent = login.dataset.msg; });
