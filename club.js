// alumni: club 1848. a template until the chapter's stripe account is live: someone picks a tier and leaves
// a name and an email, and that lands with the alumni info updates (the same google form, as "Anything else").
// to switch on real payments, set PAY to the two live payment links; the button then goes to checkout.
const PAY = { monthly: "", once: "" };
const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeMtNAWWZluwcBw5BpruInq9VdTGUfdhSM9ArZ-Cp8XHpI7HQ/formResponse";
const TIER = { monthly: "$18.48 a month", once: "$1,848 once, member for life" };

const form = document.querySelector(".join-club");
if (form) {
  const msg = form.querySelector(".up-msg"), btn = form.querySelector(".btn");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const tier = form.elements.tier.value, name = form.elements.name.value.trim(), email = form.elements.email.value.trim();
    if (PAY[tier]) { location.href = PAY[tier]; return; }
    if (!name) { msg.textContent = "Add your name first."; form.elements.name.focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = "Add your email."; form.elements.email.focus(); return; }
    btn.disabled = true; msg.textContent = "Sending…";
    try {
      await fetch(FORM, { method: "POST", mode: "no-cors", body: new URLSearchParams({ "entry.677166305": name, "entry.978666676": email, "entry.1392230411": "Club 1848 interest: " + TIER[tier] }) });
      const done = document.querySelector(".club-done");
      done.querySelector("span").textContent = name.split(/\s+/)[0];
      form.classList.add("sent"); form.querySelectorAll("input").forEach((i) => { i.disabled = true; }); done.hidden = false; done.focus({ preventScroll: true });
    } catch { btn.disabled = false; msg.textContent = "That didn't go through. Try again."; }
  });
}

// ---------- motion ----------
const club = document.querySelector(".club"), card = document.querySelector(".card-club");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (card) {
  const arrow = card.querySelector(".card-arrow");
  arrow.innerHTML = "<i>\u2192</i><i>\u2192</i>";
  card.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); history.replaceState(null, "", "#club1848");
    club.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
  });
}
if (club && !still) {
  // the year: each digit rolls up through the ones before it and the last digit lands last
  const year = club.querySelector(".up .m:last-child > span");
  year.replaceChildren(..."1848".split("").map((d, i) => {
    const el = document.createElement("span"), n = 3 + i * 2;
    el.className = "reel"; el.style.setProperty("--n", n); el.style.setProperty("--t", 1.1 + i * 0.18 + "s"); el.textContent = d;
    for (let k = 1; k <= n; k++) { const b = document.createElement("b"); b.textContent = (+d - k + 20) % 10; b.style.setProperty("--k", k); el.append(b); }
    return el;
  }));
  const perks = club.querySelector(".club-perks");
  [...perks.children].forEach((li, i) => li.style.setProperty("--d", i * 70 + "ms"));
  club.classList.add("live");
  new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { perks.classList.add("in"); o.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" }).observe(perks);
}
