// asufiji.com/rush: the sign-up form. a sign-up goes to a small sign-up service that only saves it.
const SIGNUP = ["https://asufiji-join.asufiji.workers.dev/"];
const form = document.querySelector(".form");
const msg = form.querySelector(".msg");
const done = document.querySelector(".done");
const head = document.querySelector("#list .head");
const hero = document.querySelector(".hero");
const btn = form.querySelector(".send");
const need = [["name", "your name"], ["phone", "your phone number"], ["ig", "your Instagram"], ["grade", "your grade"], ["gpa", "your GPA"]];
const handle = (v) => String(v || "").trim().replace(/^(https?:\/\/)?((www|m)\.)?instagram\.com\//i, "").replace(/^https?:\/*/i, "").replace(/^@/, "").replace(/[/?#].*$/, "");
const ig = form.elements.ig;
// the box already shows the @: a typed @ or a pasted profile link becomes just the handle
const tidyIg = () => { const h = handle(ig.value); if (h !== ig.value) ig.value = h; };
ig.addEventListener("input", () => { if (/^@|instagram\.com/i.test(ig.value)) tidyIg(); });
ig.addEventListener("change", tidyIg);
form.addEventListener("input", (e) => { e.target.classList?.remove("bad"); e.target.closest(".chips")?.classList.remove("bad"); });

// how far along: the five answers we need fill the diamond and the line across the top
const root = document.documentElement;
const answered = (k) => { const v = String(form.elements[k].value || "").trim(); return k === "phone" ? v.replace(/\D/g, "").length >= 10 : !!v; };
const track = () => {
  root.style.setProperty("--done", need.filter(([k]) => answered(k)).length / need.length);
  form.querySelectorAll(".field").forEach((f) => f.classList.toggle("ok", answered(f.querySelector(".input").name)));
};
// a ten-digit number spaces itself out while it is typed; anything else (+44, a correction in the middle) is left alone
const phone = form.elements.phone;
phone.addEventListener("input", (e) => {
  if (/^delete/.test(e.inputType || "") || phone.selectionStart !== phone.value.length || /[^\d\s().-]/.test(phone.value)) return;
  const d = phone.value.replace(/\D/g, "");
  if (d.length > 10 || d[0] === "1") return;
  phone.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
});
// ---------- the gem ----------
// a wire diamond turning inside the outline, with a spark running round the edge. it spins up on arrival,
// takes a kick from every answer, leans with the mouse, and stops when it is off screen or the tab is hidden
const gem = document.querySelector(".gem"), ctx = gem.getContext("2d");
let kick = () => {};
if (ctx) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, angle = .5, speed = calm ? 0 : 9, last = 0, seen = true, raf = 0, ink;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = gem.clientWidth; H = gem.clientHeight; if (!W) return;
    gem.width = W * d; gem.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    // the lines fade out behind the lettering, like the outline does
    ink = ctx.createLinearGradient(0, 0, 0, H);
    for (const [at, a] of [[0, 1], [.3, 1], [.4, 0], [.64, 0], [.72, 1], [1, 1]]) ink.addColorStop(at, `rgba(205, 90, 255, ${a})`);
    draw(0);
  };
  const draw = (t) => {
    ctx.clearRect(0, 0, W, H); ctx.strokeStyle = ink; ctx.lineJoin = "round";
    const cx = W / 2, top = H * .012, foot = H * .988, r = W * .476;
    const p = [0, 1, 2, 3].map((i) => { const a = angle + i * Math.PI / 2, z = Math.sin(a); return [cx + Math.cos(a) * r, H / 2 + z * H * .035, z]; });
    p.forEach(([x, y, z]) => { ctx.globalAlpha = .3 + .35 * (z + 1) / 2; ctx.lineWidth = 1 + .7 * (z + 1) / 2; ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(x, y); ctx.lineTo(cx, foot); ctx.stroke(); });
    if (calm) return;
    // the spark: a short bright run along the outline, once every five seconds
    const at = (u) => { u = ((u % 1) + 1) % 1 * 4; const c = [[cx, top], [cx + r * 1.02, H / 2], [cx, foot], [cx - r * 1.02, H / 2]], i = Math.floor(u), f = u - i, a = c[i], b = c[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    for (let i = 0; i < 14; i++) { const u = t / 5000 - i * .007, a = at(u), b = at(u - .007), fade = Math.min(1, Math.max(0, (Math.abs(a[1] / H - .52) - .13) / .06)); ctx.globalAlpha = (1 - i / 14) * fade; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
    ctx.globalAlpha = 1;
  };
  const tick = (t) => {
    raf = 0; if (!seen || document.hidden || !gem.offsetParent) return;
    const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    speed += (.55 - speed) * Math.min(1, dt * 1.9); angle += speed * dt;
    draw(t); raf = requestAnimationFrame(tick);
  };
  const go = () => { if (!calm && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  kick = (n) => { speed = Math.min(12, speed + n); };
  size(); go();
  new ResizeObserver(size).observe(gem);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(gem);
  document.addEventListener("visibilitychange", go);
}
let was = 0;
const spin = () => { const n = need.filter(([k]) => answered(k)).length; if (n > was) kick(n === need.length ? 11 : 6); was = n; };
form.addEventListener("input", spin); form.addEventListener("change", spin);

form.addEventListener("input", track); form.addEventListener("change", track);
track();

// the lattice follows a mouse; the pass tips toward it
const pass = document.querySelector(".pass"), lattice = document.querySelector(".lattice");
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let x = 0, y = 0, due = false;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    if (due) return; due = true;
    requestAnimationFrame(() => {
      due = false; lattice.classList.add("on");
      lattice.style.setProperty("--x", x + "px"); lattice.style.setProperty("--y", y + "px");
      if (pass.hidden) return;
      const r = pass.getBoundingClientRect();
      pass.style.setProperty("--ry", ((x - r.left - r.width / 2) / innerWidth) * 22 + "deg");
      pass.style.setProperty("--rx", ((r.top + r.height / 2 - y) / innerHeight) * 16 + "deg");
    });
  }, { passive: true });
  root.addEventListener("pointerleave", () => lattice.classList.remove("on"));
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  form.querySelectorAll(".bad").forEach((x) => x.classList.remove("bad"));
  const val = (k) => String(form.elements[k].value || "").trim();
  const missing = need.filter(([k]) => !val(k));
  if (missing.length) {
    for (const [k] of missing) { const el = form.elements[k]; (el instanceof RadioNodeList ? form.querySelector(`[name=${k}]`).closest(".chips") : el).classList.add("bad"); }
    msg.textContent = "Add " + missing.map(([, w]) => w).join(", ").replace(/, ([^,]*)$/, " and $1") + ".";
    return;
  }
  if (val("phone").replace(/\D/g, "").length < 10) { form.elements.phone.classList.add("bad"); msg.textContent = "That phone number looks short."; return; }
  btn.disabled = true; msg.textContent = "Sending…";
  const body = Object.fromEntries(["name", "phone", "ig", "grade", "gpa", "hometown", "hobbies", "heard", "questions", "website"].map((k) => [k, val(k)]));
  try {
    let r = null;
    for (const url of SIGNUP) {
      // only our own service's answer counts: an address with nothing behind it fails CORS or errors
      try { r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); if (r.ok || r.status === 429) break; } catch {}
    }
    if (!r) throw new Error("unreachable");
    if (r.status === 429) { msg.textContent = "Too many sign-ups from this connection. Try again in a bit."; btn.disabled = false; return; }
    if (!r.ok) throw new Error("failed");
  } catch {
    msg.textContent = "Didn't send. Check your connection and try again.";
    btn.disabled = false;
    return;
  }
  done.querySelector(".done-name").textContent = val("name").split(/\s+/)[0].replace(/^./, (c) => c.toUpperCase());
  pass.querySelector(".pass-name").textContent = val("name");
  const [who, year] = pass.querySelectorAll(".pass-more span"); who.textContent = "@" + handle(val("ig")); year.textContent = val("grade");
  hero.querySelector(".mark").hidden = true; pass.hidden = false; root.style.setProperty("--done", 0);
  // the form is much taller than the thank-you, so swapping them would leave the page scrolled down at the
  // questions: put the thank-you in the middle of the screen straight away, once the new layout is in,
  // but never so far down that the top of the diamond is cut off
  form.hidden = head.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
  requestAnimationFrame(() => {
    const r = done.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, Math.min(hero.offsetTop - 16, scrollY + r.top - (innerHeight - r.height) / 2)), behavior: "instant" });
  });
});
