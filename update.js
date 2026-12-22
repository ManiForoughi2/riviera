// alumni: the info update form. a brother says what changed, and only those fields show.
// without this script every field is on the page and the form still reads top to bottom.
//
// where the answers go: a Google Form. the page posts to its formResponse address, and each
// answer lands in that form's responses (and its sheet). to connect it, fill in FORM below:
//   action  the form's address with /viewform changed to /formResponse
//   fields  this page's field name -> that form's entry id (entry.123456789), one per question
// until it is connected the form says so instead of pretending to send.
const FORM = {
  // "FIJI Alpha Sigma: alumni info update", in the chapter's Google account; answers also go to the
  // sheet "FIJI Alpha Sigma alumni updates"
  action: "https://docs.google.com/forms/d/e/1FAIpQLSeMtNAWWZluwcBw5BpruInq9VdTGUfdhSM9ArZ-Cp8XHpI7HQ/formResponse",
  fields: {
    name: "entry.677166305", grad: "entry.1135096423", init: "entry.493177223",
    address: "entry.593810086", phone: "entry.1931302270", email: "entry.978666676",
    company: "entry.852570660", title: "entry.1166350155", other: "entry.1392230411",
  },
};

// the form stays folded away until the "Info update" card is pressed (or the address ends in #update)
const section = document.querySelector("#update");
const opener = document.querySelector('a.card[href="#update"]');
if (section && opener) {
  if (location.hash !== "#update") section.hidden = true;
  opener.setAttribute("aria-controls", "update");
  const mark = () => opener.setAttribute("aria-expanded", String(!section.hidden && !folding));
  mark();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the page below slides with the form as it opens and folds; a press halfway turns it around from there
  let run = null, folding = false;
  const fold = (open) => {
    const from = section.hidden ? 0 : section.offsetHeight, dim = section.hidden ? 0 : +getComputedStyle(section).opacity;
    // the browser must not chase the growing form with the scroll position
    document.documentElement.style.overflowAnchor = "none";
    run?.cancel(); folding = !open; section.hidden = false;
    if (still) { section.hidden = !open; folding = false; return; }
    const cs = getComputedStyle(section), pad = [cs.paddingTop, cs.paddingBottom], full = section.offsetHeight;
    const shut = { height: from + "px", opacity: dim, overflow: "clip", ...(open && !from ? { paddingTop: 0, paddingBottom: 0 } : {}) };
    const end = open ? { height: full + "px", opacity: 1, overflow: "clip", paddingTop: pad[0], paddingBottom: pad[1] } : { height: 0, opacity: 0, overflow: "clip", paddingTop: 0, paddingBottom: 0 };
    run = section.animate([shut, end], { duration: open ? 560 : 420, easing: "cubic-bezier(.4, 0, .1, 1)" });
    run.onfinish = () => { run = null; if (!open) section.hidden = true; folding = false; };
  };
  // pressed again, it folds the form away
  opener.addEventListener("click", (e) => {
    e.preventDefault();
    const open = section.hidden || folding;
    fold(open);
    history.replaceState(null, "", open ? "#update" : location.pathname + location.search);
    mark();
    if (open) {
      requestAnimationFrame(() => section.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }));
    }
  });
}

const form = document.querySelector(".update");
if (form) {
  const msg = form.querySelector(".up-msg");
  const chips = [...form.querySelectorAll('input[name="what"]')];
  const groups = [...form.querySelectorAll(".up-more")];
  form.classList.add("up-live");

  const show = () => {
    for (const g of groups) {
      const on = chips.some((c) => c.checked && c.value === g.dataset.for);
      // the cursor stays where it is: on a phone, jumping into the new field would raise the keyboard
      // over the other choices before they have been picked
      g.classList.toggle("is-on", on);
    }
    msg.textContent = "";
  };
  chips.forEach((c) => c.addEventListener("change", show));
  form.addEventListener("input", (e) => { if (e.target.name !== "what") msg.textContent = ""; });
  show();

  const value = (n) => (form.elements[n]?.value || "").trim();
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!value("name")) { msg.textContent = "Add your name first."; form.elements.name.focus(); return; }
    const open = groups.filter((g) => g.classList.contains("is-on"));
    if (!open.length) { msg.textContent = "Pick what changed."; chips[0].focus(); return; }
    const empty = open.find((g) => ![...g.querySelectorAll("input, textarea")].some((f) => f.value.trim()));
    if (empty) { msg.textContent = "Fill in the new " + empty.dataset.label + "."; empty.querySelector("input, textarea").focus(); return; }

    if (!FORM.action) { msg.textContent = "This form isn't connected yet, so nothing was sent."; return; }
    const body = new URLSearchParams();
    for (const [mine, theirs] of Object.entries(FORM.fields)) {
      // only what the brother chose to change is sent
      const g = form.elements[mine]?.closest(".up-more");
      if (theirs && (!g || g.classList.contains("is-on")) && value(mine)) body.append(theirs, value(mine));
    }
    const btn = form.querySelector(".up-send");
    btn.disabled = true; msg.textContent = "Sending…";
    try {
      // google answers without the headers a page may read, so the reply cannot be checked: a request
      // that went out is taken as sent. a dropped connection still lands in the catch below
      await fetch(FORM.action, { method: "POST", mode: "no-cors", body });
      const done = form.parentElement.querySelector(".up-done");
      done.querySelector(".up-done-name").textContent = value("name").split(/\s+/)[0];
      form.hidden = true; done.hidden = false;
      done.focus();
    } catch {
      btn.disabled = false;
      msg.textContent = "That didn't go through. Check your connection and try again.";
    }
  });
}
