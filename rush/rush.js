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
