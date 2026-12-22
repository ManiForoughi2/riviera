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
      form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
    } catch { btn.disabled = false; msg.textContent = "That didn't go through. Try again."; }
  });
}
