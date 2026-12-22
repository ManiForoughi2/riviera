// the opening, on the home page only, once per visit. on a purple screen a white pen writes "asu fiji" in
// one go, the three dots land, and the letters flood outward and open onto the page itself.
// the idea, and the zoom-and-swell flood, are from ink-flood (https://design.how/vault/ink-flood, MIT,
// Arlan Marat). the letters are the outlines of Pacifico (OFL), so no font is loaded for them.
// index.html decides whether it plays.
const PURPLE = "#5b2d90", VIOLET = "#8a55d6", LILAC = "#cdb2f2";
const WORDS = {
  asu: {
    box: [18, -238, 668, 14], pen: 86, d: "M18 -79Q18 -119 36 -155Q54 -190 85 -212Q116 -234 150 -234Q162 -234 165 -230Q169 -226 172 -214Q182 -216 194 -216Q218 -216 218 -199Q218 -188 210 -149Q199 -92 199 -69Q199 -62 203 -57Q206 -52 212 -52Q222 -52 236 -65Q240 -69 245 -74Q271 -106 284 -128Q293 -142 304 -166Q316 -190 327 -216Q336 -238 366 -238Q380 -238 386 -236Q392 -234 392 -228Q392 -225 390 -218Q388 -212 384 -206Q375 -188 375 -175Q375 -168 380 -158Q386 -150 396 -136Q412 -115 421 -100Q429 -86 429 -68Q429 -63 428 -54Q448 -62 473 -90Q474 -116 478 -139Q482 -170 494 -205Q499 -220 508 -226Q517 -233 536 -233Q548 -233 552 -230Q556 -226 556 -219Q556 -215 550 -192Q546 -174 542 -158Q532 -106 532 -88Q532 -78 535 -74Q538 -70 543 -70Q550 -70 562 -85Q574 -100 586 -131Q599 -162 610 -205Q614 -220 623 -226Q631 -233 648 -233Q658 -233 663 -227Q668 -222 668 -210Q668 -198 666 -182Q664 -167 662 -151Q656 -119 654 -93Q650 -66 650 -33Q650 -14 643 -6Q635 2 618 2Q599 2 592 -7Q584 -17 584 -45Q584 -50 586 -70Q577 -34 560 -16Q544 2 524 2Q501 2 487 -17Q482 -23 479 -32Q467 -21 456 -16Q433 -4 400 -4Q380 14 352 14Q326 14 312 2Q298 -10 298 -26Q298 -38 308 -48Q318 -58 336 -58Q342 -58 351 -56Q360 -55 364 -54Q364 -68 359 -79Q354 -90 346 -101Q338 -112 330 -120Q315 -90 300 -71Q297 -67 294 -64Q292 -61 290 -58Q270 -32 246 -15Q224 2 202 2Q186 2 172 -9Q158 -20 151 -40Q125 2 86 2Q54 2 36 -20Q18 -42 18 -79ZM139 -96 158 -188Q136 -187 119 -172Q101 -156 90 -132Q80 -106 80 -78Q80 -63 86 -56Q92 -48 104 -48Q114 -48 124 -61Q134 -74 139 -96Z",
    // the route of the pen, stroke by stroke. it uncovers the outline above, which gives the shape
    route: [
      [[158, -212], [105, -200], [62, -150], [46, -80], [62, -28], [95, -24], [135, -62], [160, -120], [184, -188]],
      [[184, -188], [172, -110], [172, -50], [205, -24], [255, -55], [300, -120], [335, -190], [368, -218]],
      [[352, -172], [385, -110], [405, -60], [382, -20], [345, -16], [325, -25], [400, -28], [470, -62]],
      [[535, -208], [512, -130], [505, -60], [530, -32], [572, -62], [612, -140], [645, -208], [628, -110], [618, -28]],
    ],
  },
  fiji: {
    box: [13, -470, 578, 228], pen: 84, d: "M455 -24Q455 -28 456 -38Q456 -40 456 -41Q428 -22 390 4Q370 108 340 168Q308 228 260 228Q234 228 219 212Q203 196 203 170Q203 135 230 95Q258 54 334 -4L337 -23Q331 -19 326 -15Q302 2 276 2Q244 2 229 -20Q214 -44 214 -82Q214 -101 219 -130Q223 -158 230 -186Q180 -186 112 -181Q100 -111 100 -50Q100 -4 106 47Q111 98 122 98Q126 98 132 80Q138 62 141 32Q144 2 144 -36Q144 -76 140 -123Q139 -137 145 -144Q150 -150 162 -150Q172 -150 178 -145Q182 -140 184 -126Q186 -90 186 -40Q186 42 166 100Q146 158 105 158Q70 158 54 107Q38 56 38 -47Q38 -108 48 -176Q44 -176 39 -176Q24 -176 18 -182Q13 -187 13 -198Q13 -211 20 -218Q26 -226 46 -228Q49 -228 56 -228Q70 -296 91 -350Q112 -406 139 -438Q166 -470 196 -470Q220 -470 232 -452Q245 -434 245 -405Q245 -304 164 -234Q225 -236 262 -236Q276 -236 286 -231Q294 -226 294 -211Q294 -201 291 -180Q288 -160 284 -140Q275 -97 275 -84Q275 -68 279 -60Q283 -52 292 -52Q301 -52 314 -64Q325 -74 346 -96Q347 -110 348 -124Q352 -152 358 -205Q360 -220 369 -226Q378 -233 396 -233Q412 -233 416 -228Q421 -224 421 -216Q421 -193 404 -89L400 -54Q434 -80 463 -100Q470 -156 482 -205Q486 -220 496 -227Q505 -233 526 -233Q547 -233 547 -216Q547 -213 546 -206Q524 -99 519 -26Q518 -10 510 -4Q501 2 483 2Q467 2 461 -4Q455 -10 455 -24ZM122 -244Q148 -262 164 -288Q181 -314 189 -341Q198 -369 198 -392Q198 -422 186 -422Q174 -422 156 -370Q138 -318 122 -244ZM324 54Q286 87 269 113Q252 140 252 160Q252 179 266 179Q279 179 294 150Q310 120 324 54Z",
    route: [
      [[150, -228], [212, -320], [222, -420], [190, -445], [140, -380], [98, -275], [76, -120], [68, 0], [80, 110], [110, 138], [150, 90], [166, 0], [162, -130]],
      [[36, -203], [140, -210], [264, -212], [252, -130], [240, -70], [265, -26], [310, -30], [365, -80]],
      [[402, -212], [386, -100], [365, 20], [330, 130], [270, 200], [230, 170], [255, 90], [330, 12], [400, -35], [475, -88]],
      [[518, -212], [496, -110], [483, -24]],
    ],
    tops: "M242 -303Q242 -320 255 -332Q269 -344 290 -344Q308 -344 320 -335Q331 -326 331 -310Q331 -290 318 -278Q305 -266 284 -266Q262 -266 252 -276Q242 -286 242 -303ZM352 -303Q352 -320 366 -332Q380 -344 400 -344Q418 -344 430 -335Q442 -326 442 -310Q442 -290 428 -278Q416 -266 394 -266Q373 -266 362 -276Q352 -286 352 -303ZM489 -303Q489 -320 503 -332Q516 -344 537 -344Q556 -344 567 -335Q578 -326 578 -310Q578 -290 566 -278Q552 -266 531 -266Q510 -266 500 -276Q489 -286 489 -303Z",
    dots: [[285, -304], [398, -304], [531, -304]],
  },
};

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const part = (t, a, b) => clamp((t - a) / (b - a));
const inOut = (k) => k * k * (3 - 2 * k);
const surge = (k) => 1 - Math.pow(1 - k, 3);
const back = (k) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);

// a smooth line through the route's points, as short steps with the length so far
function trace(route) {
  let len = 0; const out = [];
  for (const p of route) {
    let last = null;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let j = i ? 1 : 0; j <= 14; j++) {
        const t = j / 14, q = [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t));
        if (last) len += Math.hypot(q[0] - last[0], q[1] - last[1]);
        out.push({ x: q[0], y: q[1], at: len, move: !last }); last = q;
      }
    }
  }
  return { steps: out, len };
}

// milliseconds
const T = { pen: [90, 1330], dots: [1200, 1290, 1380], flood: [1680, 2320] };

export function play({ onOpen, onEdge, onDone }) {
  const canvas = document.createElement("canvas");
  canvas.className = "intro-ink"; canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) { onOpen(); onDone(); return; }
  document.body.append(canvas);
  const { asu, fiji } = WORDS;
  for (const w of [asu, fiji]) Object.assign(w, trace(w.route));
  const total = asu.len + fiji.len;
  // newer iPhone Safari lets the page show through the bar at the bottom, and a fixed layer stops above it.
  // so on touch screens the ink sits on the page itself and runs on below the screen
  const under = matchMedia("(pointer: coarse)").matches ? 260 : 0;
  let W, H, dpr, dots, box, ink, stems;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = (H + under) * dpr;
    canvas.style.height = H + under + "px";
    // side by side on a wide screen, one over the other on a tall one
    const tall = H > W;
    asu.at = [0, 0]; fiji.at = tall ? [62, 520] : [742, 0];
    box = tall ? [0, -240, 690, 750] : [16, -470, 1322, 228];
    const moved = (d, [x, y]) => { const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix([1, 0, 0, 1, x, y])); return p; };
    stems = [moved(asu.d, asu.at), moved(fiji.d, fiji.at)];
    ink = new Path2D(); ink.addPath(stems[0]); ink.addPath(stems[1]); ink.addPath(moved(fiji.tops, fiji.at));
    // the print screen: a 45 degree dot pattern, the grain of the newspaper
    const c = document.createElement("canvas"), n = Math.round(6 * dpr); c.width = c.height = n;
    const x = c.getContext("2d"); x.fillStyle = "#1c0838";
    for (const [i, j] of [[0, 0], [n, 0], [0, n], [n, n], [n / 2, n / 2]]) { x.beginPath(); x.arc(i, j, n * 0.17, 0, 7); x.fill(); }
    dots = ctx.createPattern(c, "repeat");
  };
  size(); addEventListener("resize", size);

  // put the words in the middle, zoomed about their own centre
  const place = (zoom) => {
    const [x0, y0, x1, y1] = box, bw = x1 - x0, bh = y1 - y0;
    const k = Math.min((W * 0.8) / bw, (H * 0.6) / bh) * zoom;
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (W / 2 - k * (x0 + bw / 2)), dpr * (H / 2 - k * (y0 + bh / 2)));
    return k;
  };
  // one pen, one pass: it goes straight from the u to the f
  const write = (done) => {
    [asu, fiji].forEach((w, i) => {
      const upto = done * total - (i ? asu.len : 0); if (upto <= 0) return;
      place(1); ctx.save(); ctx.clip(stems[i]); ctx.translate(...w.at); ctx.beginPath();
      for (const p of w.steps) { if (p.at > upto) break; if (p.move) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }
      ctx.lineWidth = w.pen; ctx.lineCap = ctx.lineJoin = "round"; ctx.strokeStyle = "#fff"; ctx.stroke(); ctx.restore();
    });
  };
  // zoom and swell at once: the zoom does the early work, the swell closes the gaps between the strokes
  const flood = (k, extra, color) => {
    const m = place(1 + 1.6 * surge(k) * k);
    ctx.fillStyle = ctx.strokeStyle = color; ctx.lineJoin = ctx.lineCap = "round";
    ctx.lineWidth = Math.max(0.01, (Math.hypot(W, H + under) * 0.95 * Math.pow(k, 1.9) + extra) / m);
    ctx.fill(ink); ctx.stroke(ink);
  };

  let t0 = 0, skip = 0, opened = false, edge = false, over = false;
  const hurry = () => { if (!skip && !opened) skip = 1; };
  const kinds = ["pointerdown", "keydown", "wheel", "touchmove"];
  kinds.forEach((n) => addEventListener(n, hurry, { passive: true }));
  const end = () => {
    if (over) return; over = true;
    kinds.forEach((n) => removeEventListener(n, hurry)); removeEventListener("resize", size);
    canvas.remove(); if (!opened) onOpen(); onDone();
  };

  const draw = (now) => {
    if (over) return;
    t0 ||= now;
    let t = now - t0;
    // a tap, a key or a scroll goes straight to the page
    if (skip === 1) { t0 = now - T.flood[0]; t = T.flood[0]; skip = 2; }
    const k = part(t, ...T.flood);
    canvas.style.transform = `translateY(${scrollY}px)`;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = PURPLE; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 0.2; ctx.fillStyle = dots; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.globalAlpha = 1;
    if (!k) {
      write(inOut(part(t, ...T.pen)));
      place(1); ctx.translate(...fiji.at); ctx.fillStyle = "#fff";
      fiji.dots.forEach(([x, y], i) => {
        const d = part(t, T.dots[i], T.dots[i] + 200); if (!d) return;
        ctx.beginPath(); ctx.ellipse(x, y, 45 * back(d), 39 * back(d), -0.25, 0, 7); ctx.fill();
      });
    } else {
      if (!opened) { opened = true; onOpen(); }
      // the ink has reached the top: the strip behind the clock goes back to white with it
      if (!edge && k > (H > W ? 0.3 : 0.4)) { edge = true; onEdge(); }
      // two rings of lighter ink run ahead of the opening, then the page shows where the ink has been
      flood(k, 190 * k, VIOLET); flood(k, 90 * k, LILAC);
      ctx.globalCompositeOperation = "destination-out"; flood(k, 0, "#000");
      const veil = 1 - part(k, 0, 0.45);
      if (veil) { ctx.globalCompositeOperation = "destination-over"; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${veil})`; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      if (k >= 1) return end();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
  setTimeout(end, 5000);                          // whatever happens, the page is never left covered
}
